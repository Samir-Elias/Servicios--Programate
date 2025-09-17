import { moduleDB } from './ModuleDatabaseService';
import { Product, Business, Order } from '../types';

export interface Salad extends Product {
  ingredients: string[];
  dressings: string[];
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  preparationTime: number; // en minutos
  customizationOptions: {
    base: string[];
    proteins: string[];
    vegetables: string[];
    dressings: string[];
    extras: string[];
  };
}

export interface Ingredient {
  id: string;
  name: string;
  category: 'base' | 'protein' | 'vegetable' | 'dressing' | 'extra';
  price: number;
  calories: number;
  isAvailable: boolean;
  allergens?: string[];
}

export class EnsaladasService {
  private static instance: EnsaladasService;
  private db: any;

  static getInstance(): EnsaladasService {
    if (!EnsaladasService.instance) {
      EnsaladasService.instance = new EnsaladasService();
    }
    return EnsaladasService.instance;
  }

  private async getDB() {
    if (!this.db) {
      this.db = await moduleDB.getModuleDatabase('ENSALADAS');
    }
    return this.db;
  }

  // === ENSALADAS ===
  async getSalads(filters?: {
    category?: string;
    search?: string;
    maxPrice?: number;
    dietary?: string[]; // ['vegano', 'sin-gluten', 'bajo-carb']
  }): Promise<Salad[]> {
    const db = await this.getDB();
    let salads = db.data.salads || [];

    if (filters) {
      if (filters.category) {
        salads = salads.filter((s: Salad) => s.category === filters.category);
      }
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        salads = salads.filter((s: Salad) => 
          s.name.toLowerCase().includes(searchTerm) ||
          s.description.toLowerCase().includes(searchTerm) ||
          s.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
        );
      }
      if (filters.maxPrice) {
        salads = salads.filter((s: Salad) => s.price <= filters.maxPrice!);
      }
      if (filters.dietary && filters.dietary.length > 0) {
        salads = salads.filter((s: Salad) => 
          s.tags?.some(tag => filters.dietary!.includes(tag))
        );
      }
    }

    return salads;
  }

  async getSaladById(id: string): Promise<Salad | null> {
    const db = await this.getDB();
    const salads = db.data.salads || [];
    return salads.find((s: Salad) => s.id === id) || null;
  }

  async createCustomSalad(saladData: {
    base: string;
    proteins: string[];
    vegetables: string[];
    dressing: string;
    extras: string[];
    note?: string;
  }): Promise<Salad> {
    const ingredients = await this.getIngredients();
    const baseIngredient = ingredients.find(i => i.name === saladData.base);
    const proteinIngredients = ingredients.filter(i => saladData.proteins.includes(i.name));
    const vegetableIngredients = ingredients.filter(i => saladData.vegetables.includes(i.name));
    const dressingIngredient = ingredients.find(i => i.name === saladData.dressing);
    const extraIngredients = ingredients.filter(i => saladData.extras.includes(i.name));

    const allIngredients = [
      baseIngredient,
      ...proteinIngredients,
      ...vegetableIngredients,
      dressingIngredient,
      ...extraIngredients,
    ].filter(Boolean);

    const totalPrice = allIngredients.reduce((sum, ing) => sum + (ing?.price || 0), 0);
    const totalCalories = allIngredients.reduce((sum, ing) => sum + (ing?.calories || 0), 0);

    const customSalad: Salad = {
      id: this.generateId(),
      businessId: 'ensaladas1',
      moduleType: 'ensaladas',
      name: `Ensalada Personalizada - ${saladData.base}`,
      description: `Ensalada personalizada con ${saladData.base}, ${saladData.proteins.join(', ')}, ${saladData.vegetables.join(', ')} y aderezo ${saladData.dressing}`,
      price: totalPrice,
      category: 'Ensaladas Personalizadas',
      images: ['https://via.placeholder.com/300x300/4caf50/ffffff?text=Ensalada+Custom'],
      isAvailable: true,
      stockQuantity: 999, // Las ensaladas personalizadas no tienen stock limitado
      minOrderQuantity: 1,
      tags: ['personalizada', 'fresca'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
      ingredients: [
        saladData.base,
        ...saladData.proteins,
        ...saladData.vegetables,
        saladData.dressing,
        ...saladData.extras,
      ],
      dressings: [saladData.dressing],
      nutritionalInfo: {
        calories: totalCalories,
        protein: proteinIngredients.reduce((sum, ing) => sum + (ing?.calories || 0) * 0.3, 0),
        carbs: allIngredients.reduce((sum, ing) => sum + (ing?.calories || 0) * 0.4, 0),
        fat: allIngredients.reduce((sum, ing) => sum + (ing?.calories || 0) * 0.3, 0),
      },
      preparationTime: 15,
      customizationOptions: {
        base: ['Lechuga', 'Espinaca', 'Rúcula', 'Mezcla de hojas'],
        proteins: ['Pollo', 'Atún', 'Huevo', 'Queso feta', 'Tofu'],
        vegetables: ['Tomate', 'Pepino', 'Cebolla', 'Zanahoria', 'Palta'],
        dressings: ['César', 'Vinagreta', 'Yogurt', 'Mostaza'],
        extras: ['Crutones', 'Nueces', 'Semillas', 'Aceitunas'],
      },
    };

    return customSalad;
  }

  // === INGREDIENTES ===
  async getIngredients(category?: string): Promise<Ingredient[]> {
    const db = await this.getDB();
    let ingredients = db.data.ingredients || [];

    if (category) {
      ingredients = ingredients.filter((i: Ingredient) => i.category === category);
    }

    return ingredients;
  }

  async addIngredient(ingredient: Omit<Ingredient, 'id'>): Promise<Ingredient> {
    const db = await this.getDB();
    const newIngredient: Ingredient = {
      ...ingredient,
      id: this.generateId(),
    };

    db.data.ingredients.push(newIngredient);
    await db.set('ingredients', db.data.ingredients);
    return newIngredient;
  }

  // === ADEREZOS ===
  async getDressings(): Promise<Ingredient[]> {
    return this.getIngredients('dressing');
  }

  // === PEDIDOS ===
  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const db = await this.getDB();
    const newOrder: Order = {
      ...orderData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.data.orders.push(newOrder);
    await db.set('orders', db.data.orders);
    return newOrder;
  }

  async getOrders(userId?: string): Promise<Order[]> {
    const db = await this.getDB();
    let orders = db.data.orders || [];

    if (userId) {
      orders = orders.filter((o: Order) => o.userId === userId);
    }

    return orders.sort((a: Order, b: Order) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  // === CONFIGURACIÓN ===
  async getSettings(): Promise<any> {
    const db = await this.getDB();
    return db.data.settings || {};
  }

  // === INICIALIZAR DATOS DE EJEMPLO ===
  async initializeSampleData(): Promise<void> {
    const db = await this.getDB();
    
    if (db.data.salads.length === 0) {
      const sampleSalads: Salad[] = [
        {
          id: 'salad1',
          businessId: 'ensaladas1',
          moduleType: 'ensaladas',
          name: 'Ensalada César',
          description: 'Lechuga romana, crutones, queso parmesano y aderezo César clásico.',
          price: 1500,
          category: 'Ensaladas Clásicas',
          images: ['https://via.placeholder.com/300x300/4caf50/ffffff?text=Cesar'],
          isAvailable: true,
          stockQuantity: 50,
          minOrderQuantity: 1,
          tags: ['clásica', 'cremosa', 'destacado'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          ingredients: ['Lechuga romana', 'Crutones', 'Queso parmesano', 'Aderezo César'],
          dressings: ['César'],
          nutritionalInfo: {
            calories: 320,
            protein: 12,
            carbs: 15,
            fat: 25,
          },
          preparationTime: 10,
          customizationOptions: {
            base: ['Lechuga romana', 'Lechuga iceberg'],
            proteins: ['Pollo', 'Bacon'],
            vegetables: ['Tomate', 'Cebolla'],
            dressings: ['César', 'César light'],
            extras: ['Crutones extra', 'Queso extra'],
          },
        },
        {
          id: 'salad2',
          businessId: 'ensaladas1',
          moduleType: 'ensaladas',
          name: 'Ensalada Griega',
          description: 'Lechuga, tomate, pepino, cebolla, aceitunas, queso feta y aderezo de oliva.',
          price: 1800,
          category: 'Ensaladas Mediterráneas',
          images: ['https://via.placeholder.com/300x300/2196f3/ffffff?text=Griega'],
          isAvailable: true,
          stockQuantity: 40,
          minOrderQuantity: 1,
          tags: ['mediterránea', 'fresca', 'vegana'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          ingredients: ['Lechuga', 'Tomate', 'Pepino', 'Cebolla', 'Aceitunas', 'Queso feta'],
          dressings: ['Vinagreta de oliva'],
          nutritionalInfo: {
            calories: 280,
            protein: 8,
            carbs: 12,
            fat: 22,
          },
          preparationTime: 12,
          customizationOptions: {
            base: ['Lechuga', 'Espinaca'],
            proteins: ['Queso feta', 'Tofu'],
            vegetables: ['Tomate', 'Pepino', 'Cebolla', 'Aceitunas'],
            dressings: ['Vinagreta', 'Aceite de oliva'],
            extras: ['Oregano', 'Aceitunas extra'],
          },
        },
        {
          id: 'salad3',
          businessId: 'ensaladas1',
          moduleType: 'ensaladas',
          name: 'Ensalada Caprese',
          description: 'Tomate, mozzarella fresca, albahaca y aceite de oliva extra virgen.',
          price: 2000,
          category: 'Ensaladas Italianas',
          images: ['https://via.placeholder.com/300x300/ff9800/ffffff?text=Caprese'],
          isAvailable: true,
          stockQuantity: 30,
          minOrderQuantity: 1,
          tags: ['italiana', 'fresca', 'mozzarella'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          ingredients: ['Tomate', 'Mozzarella fresca', 'Albahaca', 'Aceite de oliva'],
          dressings: ['Aceite de oliva'],
          nutritionalInfo: {
            calories: 250,
            protein: 15,
            carbs: 8,
            fat: 18,
          },
          preparationTime: 8,
          customizationOptions: {
            base: ['Tomate', 'Tomate cherry'],
            proteins: ['Mozzarella', 'Burrata'],
            vegetables: ['Albahaca', 'Rúcula'],
            dressings: ['Aceite de oliva', 'Balsámico'],
            extras: ['Pimienta', 'Sal marina'],
          },
        },
      ];

      await db.set('salads', sampleSalads);
    }

    if (db.data.ingredients.length === 0) {
      const sampleIngredients: Ingredient[] = [
        // Bases
        { id: 'base1', name: 'Lechuga', category: 'base', price: 200, calories: 20, isAvailable: true },
        { id: 'base2', name: 'Espinaca', category: 'base', price: 250, calories: 25, isAvailable: true },
        { id: 'base3', name: 'Rúcula', category: 'base', price: 300, calories: 30, isAvailable: true },
        { id: 'base4', name: 'Mezcla de hojas', category: 'base', price: 280, calories: 25, isAvailable: true },
        
        // Proteínas
        { id: 'prot1', name: 'Pollo', category: 'protein', price: 800, calories: 150, isAvailable: true },
        { id: 'prot2', name: 'Atún', category: 'protein', price: 600, calories: 120, isAvailable: true },
        { id: 'prot3', name: 'Huevo', category: 'protein', price: 200, calories: 80, isAvailable: true },
        { id: 'prot4', name: 'Queso feta', category: 'protein', price: 500, calories: 100, isAvailable: true },
        { id: 'prot5', name: 'Tofu', category: 'protein', price: 400, calories: 90, isAvailable: true },
        
        // Vegetales
        { id: 'veg1', name: 'Tomate', category: 'vegetable', price: 150, calories: 15, isAvailable: true },
        { id: 'veg2', name: 'Pepino', category: 'vegetable', price: 100, calories: 10, isAvailable: true },
        { id: 'veg3', name: 'Cebolla', category: 'vegetable', price: 80, calories: 8, isAvailable: true },
        { id: 'veg4', name: 'Zanahoria', category: 'vegetable', price: 120, calories: 12, isAvailable: true },
        { id: 'veg5', name: 'Palta', category: 'vegetable', price: 400, calories: 200, isAvailable: true },
        
        // Aderezos
        { id: 'dress1', name: 'César', category: 'dressing', price: 100, calories: 80, isAvailable: true },
        { id: 'dress2', name: 'Vinagreta', category: 'dressing', price: 80, calories: 60, isAvailable: true },
        { id: 'dress3', name: 'Yogurt', category: 'dressing', price: 90, calories: 40, isAvailable: true },
        { id: 'dress4', name: 'Mostaza', category: 'dressing', price: 70, calories: 50, isAvailable: true },
        
        // Extras
        { id: 'extra1', name: 'Crutones', category: 'extra', price: 150, calories: 60, isAvailable: true },
        { id: 'extra2', name: 'Nueces', category: 'extra', price: 200, calories: 100, isAvailable: true },
        { id: 'extra3', name: 'Semillas', category: 'extra', price: 120, calories: 80, isAvailable: true },
        { id: 'extra4', name: 'Aceitunas', category: 'extra', price: 180, calories: 70, isAvailable: true },
      ];

      await db.set('ingredients', sampleIngredients);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

// Instancia singleton
export const ensaladasService = EnsaladasService.getInstance();
