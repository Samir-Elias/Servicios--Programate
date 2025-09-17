import { Business, Product } from '../types';

// Interfaz para el menú interactivo
export interface InteractiveMenu {
  id: string;
  businessId: string;
  businessName: string;
  businessType: string;
  products: Product[];
  backgroundImage?: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  socialLinks: {
    instagram?: string;
    whatsapp?: string;
    facebook?: string;
  };
  publicUrl: string;
  lastUpdated: string;
}

// Interfaz para comandos de IA
export interface AICommand {
  type: 'price_update' | 'add_product' | 'remove_product' | 'update_description' | 'update_availability';
  productId?: string;
  productName?: string;
  newPrice?: number;
  newDescription?: string;
  isAvailable?: boolean;
  category?: string;
}

// Interfaz para respuesta de IA
export interface AIResponse {
  success: boolean;
  message: string;
  command?: AICommand;
  updatedMenu?: InteractiveMenu;
}

export class AIService {
  private static instance: AIService;
  private apiKey: string = 'YOUR_GEMINI_API_KEY'; // Reemplazar con tu API key real

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  // === PROCESAR MENSAJE DE IA ===
  async processMessage(message: string, businessId: string): Promise<AIResponse> {
    try {
      // Simular procesamiento de IA (en producción usarías Gemini API)
      const command = await this.parseMessage(message);
      
      if (command) {
        const updatedMenu = await this.executeCommand(command, businessId);
        return {
          success: true,
          message: this.generateResponseMessage(command),
          command,
          updatedMenu
        };
      }

      return {
        success: false,
        message: 'No pude entender tu mensaje. Intenta con: "La hamburguesa crispy subió $1500" o "Agregar pizza margherita $2000"'
      };
    } catch (error) {
      console.error('Error procesando mensaje de IA:', error);
      return {
        success: false,
        message: 'Hubo un error procesando tu mensaje. Intenta de nuevo.'
      };
    }
  }

  // === PARSEAR MENSAJE NATURAL ===
  private async parseMessage(message: string): Promise<AICommand | null> {
    const lowerMessage = message.toLowerCase();

    // Patrones para actualizar precios
    const priceUpdatePattern = /(?:el|la|los|las)?\s*([^,]+?)\s*(?:subió|subió|bajó|bajo|está|esta|vale|cuesta)\s*\$?(\d+)/i;
    const priceMatch = lowerMessage.match(priceUpdatePattern);

    if (priceMatch) {
      const productName = priceMatch[1].trim();
      const newPrice = parseInt(priceMatch[2]);
      
      return {
        type: 'price_update',
        productName,
        newPrice
      };
    }

    // Patrones para agregar productos
    const addProductPattern = /(?:agregar|añadir|nuevo|nueva)\s+([^,]+?)\s*\$?(\d+)/i;
    const addMatch = lowerMessage.match(addProductPattern);

    if (addMatch) {
      const productName = addMatch[1].trim();
      const price = parseInt(addMatch[2]);
      
      return {
        type: 'add_product',
        productName,
        newPrice: price
      };
    }

    // Patrones para quitar productos
    const removeProductPattern = /(?:quitar|eliminar|borrar|no\s+tener)\s+([^,]+)/i;
    const removeMatch = lowerMessage.match(removeProductPattern);

    if (removeMatch) {
      const productName = removeMatch[1].trim();
      
      return {
        type: 'remove_product',
        productName
      };
    }

    // Patrones para actualizar disponibilidad
    const availabilityPattern = /(?:no\s+hay|agotado|sin\s+stock|disponible|hay\s+stock)\s+([^,]+)/i;
    const availabilityMatch = lowerMessage.match(availabilityPattern);

    if (availabilityMatch) {
      const productName = availabilityMatch[1].trim();
      const isAvailable = !lowerMessage.includes('no hay') && !lowerMessage.includes('agotado') && !lowerMessage.includes('sin stock');
      
      return {
        type: 'update_availability',
        productName,
        isAvailable
      };
    }

    return null;
  }

  // === EJECUTAR COMANDO ===
  private async executeCommand(command: AICommand, businessId: string): Promise<InteractiveMenu> {
    // En producción, aquí actualizarías la base de datos real
    // Por ahora, simulamos la actualización
    
    const menu = await this.getInteractiveMenu(businessId);
    
    switch (command.type) {
      case 'price_update':
        if (command.productName && command.newPrice) {
          const product = menu.products.find(p => 
            p.name.toLowerCase().includes(command.productName!.toLowerCase())
          );
          if (product) {
            product.price = command.newPrice;
            product.updatedAt = new Date().toISOString();
          }
        }
        break;

      case 'add_product':
        if (command.productName && command.newPrice) {
          const newProduct: Product = {
            id: `prod_${Date.now()}`,
            businessId,
            moduleType: menu.businessType,
            name: command.productName,
            description: `Producto agregado por IA`,
            price: command.newPrice,
            category: 'General',
            images: ['https://via.placeholder.com/150/22c55e/ffffff?text=Nuevo'],
            isAvailable: true,
            stockQuantity: 999,
            minOrderQuantity: 1,
            tags: ['nuevo', 'ia'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true,
          };
          menu.products.push(newProduct);
        }
        break;

      case 'remove_product':
        if (command.productName) {
          menu.products = menu.products.filter(p => 
            !p.name.toLowerCase().includes(command.productName!.toLowerCase())
          );
        }
        break;

      case 'update_availability':
        if (command.productName) {
          const product = menu.products.find(p => 
            p.name.toLowerCase().includes(command.productName!.toLowerCase())
          );
          if (product) {
            product.isAvailable = command.isAvailable || false;
            product.updatedAt = new Date().toISOString();
          }
        }
        break;
    }

    menu.lastUpdated = new Date().toISOString();
    return menu;
  }

  // === GENERAR RESPUESTA ===
  private generateResponseMessage(command: AICommand): string {
    switch (command.type) {
      case 'price_update':
        return `✅ Precio actualizado: ${command.productName} ahora cuesta $${command.newPrice}`;
      case 'add_product':
        return `✅ Producto agregado: ${command.productName} por $${command.newPrice}`;
      case 'remove_product':
        return `✅ Producto eliminado: ${command.productName}`;
      case 'update_availability':
        return `✅ Disponibilidad actualizada: ${command.productName} ${command.isAvailable ? 'disponible' : 'agotado'}`;
      default:
        return '✅ Cambio realizado correctamente';
    }
  }

  // === OBTENER MENÚ INTERACTIVO ===
  async getInteractiveMenu(businessId: string): Promise<InteractiveMenu> {
    // En producción, esto vendría de la base de datos
    // Por ahora, simulamos con datos mock
    
    const business = await this.getBusinessById(businessId);
    const products = await this.getProductsByBusinessId(businessId);

    return {
      id: `menu_${businessId}`,
      businessId,
      businessName: business.name,
      businessType: business.businessType,
      products,
      backgroundImage: 'https://via.placeholder.com/800x600/22c55e/ffffff?text=Menu+Background',
      theme: {
        primaryColor: '#22c55e',
        secondaryColor: '#ffffff',
        fontFamily: 'Arial'
      },
      socialLinks: {
        instagram: business.contactInfo?.whatsapp,
        whatsapp: business.contactInfo?.whatsapp
      },
      publicUrl: `https://progamate.app/menu/${businessId}`,
      lastUpdated: new Date().toISOString()
    };
  }

  // === CREAR MENÚ INTERACTIVO ===
  async createInteractiveMenu(businessId: string, config: Partial<InteractiveMenu>): Promise<InteractiveMenu> {
    const baseMenu = await this.getInteractiveMenu(businessId);
    const newMenu = { ...baseMenu, ...config };
    
    // En producción, guardarías en la base de datos
    console.log('Menú interactivo creado:', newMenu);
    
    return newMenu;
  }

  // === GENERAR LINK PÚBLICO ===
  generatePublicLink(businessId: string): string {
    return `https://progamate.app/menu/${businessId}`;
  }

  // === MÉTODOS AUXILIARES ===
  private async getBusinessById(id: string): Promise<Business> {
    // Simular obtención de negocio
    return {
      id,
      name: 'Negocio de Ejemplo',
      description: 'Descripción del negocio',
      ownerId: 'owner1',
      businessType: 'restaurante',
      modules: ['restaurante'],
      isVerified: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
      address: {
        street: 'Calle Ejemplo 123',
        city: 'Buenos Aires',
        state: 'CABA',
        zipCode: '1000',
        country: 'Argentina'
      },
      contactInfo: {
        phone: '+54 11 1234-5678',
        email: 'info@ejemplo.com',
        whatsapp: '+54 11 1234-5678'
      }
    };
  }

  private async getProductsByBusinessId(businessId: string): Promise<Product[]> {
    // Simular obtención de productos
    return [
      {
        id: 'prod1',
        businessId,
        moduleType: 'restaurante',
        name: 'Hamburguesa Clásica',
        description: 'Hamburguesa con lechuga, tomate y cebolla',
        price: 2500,
        category: 'Hamburguesas',
        images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Burger'],
        isAvailable: true,
        stockQuantity: 50,
        minOrderQuantity: 1,
        tags: ['hamburguesa', 'clásica'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      },
      {
        id: 'prod2',
        businessId,
        moduleType: 'restaurante',
        name: 'Pizza Margherita',
        description: 'Pizza con salsa de tomate, mozzarella y albahaca',
        price: 1800,
        category: 'Pizzas',
        images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Pizza'],
        isAvailable: true,
        stockQuantity: 30,
        minOrderQuantity: 1,
        tags: ['pizza', 'italiana'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      }
    ];
  }
}

// Instancia singleton
export const aiService = AIService.getInstance();
