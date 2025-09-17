import { moduleDB } from './ModuleDatabaseService';
import { Product, Business, Order } from '../types';

export class VerduleriaService {
  private static instance: VerduleriaService;
  private db: any;

  static getInstance(): VerduleriaService {
    if (!VerduleriaService.instance) {
      VerduleriaService.instance = new VerduleriaService();
    }
    return VerduleriaService.instance;
  }

  private async getDB() {
    if (!this.db) {
      this.db = await moduleDB.getModuleDatabase('VERDULERIA');
    }
    return this.db;
  }

  // === PRODUCTOS ===
  async getProducts(filters?: {
    category?: string;
    search?: string;
    inStock?: boolean;
    featured?: boolean;
  }): Promise<Product[]> {
    const db = await this.getDB();
    let products = db.data.products || [];

    if (filters) {
      if (filters.category) {
        products = products.filter((p: Product) => p.category === filters.category);
      }
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        products = products.filter((p: Product) => 
          p.name.toLowerCase().includes(searchTerm) ||
          p.description.toLowerCase().includes(searchTerm) ||
          p.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
        );
      }
      if (filters.inStock) {
        products = products.filter((p: Product) => p.stockQuantity > 0);
      }
      if (filters.featured) {
        products = products.filter((p: Product) => p.tags?.includes('destacado'));
      }
    }

    return products;
  }

  async getProductById(id: string): Promise<Product | null> {
    const db = await this.getDB();
    const products = db.data.products || [];
    return products.find((p: Product) => p.id === id) || null;
  }

  async addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    const db = await this.getDB();
    const newProduct: Product = {
      ...product,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.data.products.push(newProduct);
    await db.set('products', db.data.products);
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    const db = await this.getDB();
    const products = db.data.products || [];
    const index = products.findIndex((p: Product) => p.id === id);
    
    if (index === -1) return null;

    products[index] = {
      ...products[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await db.set('products', products);
    return products[index];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const db = await this.getDB();
    const products = db.data.products || [];
    const filteredProducts = products.filter((p: Product) => p.id !== id);
    
    if (filteredProducts.length === products.length) return false;

    await db.set('products', filteredProducts);
    return true;
  }

  // === CATEGORÍAS ===
  async getCategories(): Promise<string[]> {
    const db = await this.getDB();
    return db.data.categories || [];
  }

  async addCategory(category: string): Promise<void> {
    const db = await this.getDB();
    const categories = db.data.categories || [];
    if (!categories.includes(category)) {
      categories.push(category);
      await db.set('categories', categories);
    }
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

  async updateOrderStatus(orderId: string, status: string): Promise<Order | null> {
    const db = await this.getDB();
    const orders = db.data.orders || [];
    const index = orders.findIndex((o: Order) => o.id === orderId);
    
    if (index === -1) return null;

    orders[index] = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
    };

    await db.set('orders', orders);
    return orders[index];
  }

  // === CONFIGURACIÓN ===
  async getSettings(): Promise<any> {
    const db = await this.getDB();
    return db.data.settings || {};
  }

  async updateSettings(settings: any): Promise<void> {
    const db = await this.getDB();
    await db.set('settings', { ...db.data.settings, ...settings });
  }

  // === BÚSQUEDA AVANZADA ===
  async searchProducts(query: {
    text?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    tags?: string[];
    inStock?: boolean;
  }): Promise<Product[]> {
    const db = await this.getDB();
    let products = db.data.products || [];

    if (query.text) {
      const searchTerm = query.text.toLowerCase();
      products = products.filter((p: Product) => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (query.category) {
      products = products.filter((p: Product) => p.category === query.category);
    }

    if (query.minPrice !== undefined) {
      products = products.filter((p: Product) => p.price >= query.minPrice!);
    }

    if (query.maxPrice !== undefined) {
      products = products.filter((p: Product) => p.price <= query.maxPrice!);
    }

    if (query.tags && query.tags.length > 0) {
      products = products.filter((p: Product) => 
        p.tags?.some(tag => query.tags!.includes(tag))
      );
    }

    if (query.inStock) {
      products = products.filter((p: Product) => p.stockQuantity > 0);
    }

    return products;
  }

  // === PRODUCTOS DESTACADOS ===
  async getFeaturedProducts(): Promise<Product[]> {
    return this.getProducts({ featured: true });
  }

  // === PRODUCTOS POR PRECIO ===
  async getProductsByPriceRange(minPrice: number, maxPrice: number): Promise<Product[]> {
    return this.searchProducts({ minPrice, maxPrice });
  }

  // === ESTADÍSTICAS ===
  async getStats(): Promise<{
    totalProducts: number;
    totalOrders: number;
    categoriesCount: number;
    averageOrderValue: number;
    topProducts: Product[];
  }> {
    const db = await this.getDB();
    const products = db.data.products || [];
    const orders = db.data.orders || [];
    const categories = db.data.categories || [];

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const categoriesCount = categories.length;

    const totalOrderValue = orders.reduce((sum: number, order: Order) => sum + order.totalAmount, 0);
    const averageOrderValue = totalOrders > 0 ? totalOrderValue / totalOrders : 0;

    // Top productos (por cantidad vendida - simulado)
    const topProducts = products
      .sort((a: Product, b: Product) => b.stockQuantity - a.stockQuantity)
      .slice(0, 5);

    return {
      totalProducts,
      totalOrders,
      categoriesCount,
      averageOrderValue,
      topProducts,
    };
  }

  // === UTILIDADES ===
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // === INICIALIZAR DATOS DE EJEMPLO ===
  async initializeSampleData(): Promise<void> {
    const db = await this.getDB();
    
    if (db.data.products.length === 0) {
      const sampleProducts: Product[] = [
        {
          id: 'prod1',
          businessId: 'verduleria1',
          moduleType: 'verduleria',
          name: 'Tomates Perita',
          description: 'Tomates frescos y jugosos, ideales para ensaladas y salsas.',
          price: 850,
          category: 'Verduras',
          images: ['https://via.placeholder.com/300x300/ff5722/ffffff?text=Tomates'],
          isAvailable: true,
          stockQuantity: 100,
          minOrderQuantity: 1,
          tags: ['fresco', 'orgánico', 'destacado'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'prod2',
          businessId: 'verduleria1',
          moduleType: 'verduleria',
          name: 'Manzanas Rojas',
          description: 'Manzanas dulces y crujientes, perfectas para un snack saludable.',
          price: 1200,
          category: 'Frutas',
          images: ['https://via.placeholder.com/300x300/4caf50/ffffff?text=Manzanas'],
          isAvailable: true,
          stockQuantity: 80,
          minOrderQuantity: 1,
          tags: ['dulce', 'saludable', 'destacado'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'prod3',
          businessId: 'verduleria1',
          moduleType: 'verduleria',
          name: 'Lechuga Mantecosa',
          description: 'Lechuga fresca y tierna, perfecta para ensaladas.',
          price: 450,
          category: 'Verduras',
          images: ['https://via.placeholder.com/300x300/8bc34a/ffffff?text=Lechuga'],
          isAvailable: true,
          stockQuantity: 60,
          minOrderQuantity: 1,
          tags: ['fresco', 'verde'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'prod4',
          businessId: 'verduleria1',
          moduleType: 'verduleria',
          name: 'Bananas',
          description: 'Bananas maduras y dulces, ricas en potasio.',
          price: 600,
          category: 'Frutas',
          images: ['https://via.placeholder.com/300x300/ffc107/ffffff?text=Bananas'],
          isAvailable: true,
          stockQuantity: 120,
          minOrderQuantity: 1,
          tags: ['dulce', 'energético'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'prod5',
          businessId: 'verduleria1',
          moduleType: 'verduleria',
          name: 'Cebolla',
          description: 'Cebollas frescas, base fundamental para cocinar.',
          price: 300,
          category: 'Verduras',
          images: ['https://via.placeholder.com/300x300/795548/ffffff?text=Cebolla'],
          isAvailable: true,
          stockQuantity: 200,
          minOrderQuantity: 1,
          tags: ['fresco', 'básico'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
      ];

      await db.set('products', sampleProducts);
    }
  }
}

// Instancia singleton
export const verduleriaService = VerduleriaService.getInstance();
