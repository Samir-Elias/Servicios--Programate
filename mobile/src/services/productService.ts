import api from './api';
import { Product } from '../types';

export const productService = {
  async getProductsByBusinessId(businessId: string): Promise<Product[]> {
    try {
      const response = await api.get(`/products/business/${businessId}`);
      return response.data;
    } catch (error) {
      console.log('Backend no disponible, usando datos mock de productos');
      return getMockProducts(businessId);
    }
  },

  async getProductsByBusiness(businessId: string): Promise<Product[]> {
    return this.getProductsByBusinessId(businessId);
  },

  async getProductsByModule(businessId: string, moduleType: string): Promise<Product[]> {
    try {
      const response = await api.get(`/products/business/${businessId}/module/${moduleType}`);
      return response.data;
    } catch (error) {
      console.log('Backend no disponible, usando datos mock de productos');
      return getMockProducts(businessId, moduleType);
    }
  },

  async createProduct(product: Partial<Product>): Promise<Product> {
    const response = await api.post('/products', product);
    return response.data;
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
  }
};

// Mock data for development
function getMockProducts(businessId: string, moduleType?: string): Product[] {
  const baseProducts: Product[] = [
    // Verdulería - Datos específicos del proyecto VERDULERIA
    {
      id: '1',
      businessId,
      moduleType: 'verduleria',
      name: 'Tomates',
      description: 'Tomates frescos de la huerta, perfectos para ensaladas',
      price: 800,
      category: 'Verduras',
      images: ['https://images.unsplash.com/photo-1546470427-5c4b0a0a0a0a?w=400&h=300&fit=crop'],
      isAvailable: true,
      stockQuantity: 50,
      minOrderQuantity: 0.5,
      maxOrderQuantity: 10,
      tags: ['fresco', 'orgánico', 'local'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
      // Campos específicos de verdulería
      icon: 'leaf',
      color: '#22c55e',
      isPromotion: false,
      oldPrice: null,
      stock: 'Disponible'
    },
    {
      id: '2',
      businessId,
      moduleType: 'verduleria',
      name: 'Lechuga',
      description: 'Lechuga fresca y crujiente, ideal para ensaladas',
      price: 500,
      category: 'Verduras',
      images: ['https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=300&fit=crop'],
      isAvailable: true,
      stockQuantity: 30,
      minOrderQuantity: 0.5,
      maxOrderQuantity: 5,
      tags: ['fresco', 'verde', 'saludable'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
      icon: 'leaf',
      color: '#10b981',
      isPromotion: false,
      oldPrice: null,
      stock: 'Disponible'
    },
    {
      id: '3',
      businessId,
      moduleType: 'verduleria',
      name: 'Manzanas',
      description: 'Manzanas rojas deliciosas y jugosas',
      price: 1200,
      category: 'Frutas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 40,
      minOrderQuantity: 1,
      maxOrderQuantity: 8,
      tags: ['dulce', 'fresco', 'vitaminas'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '4',
      businessId,
      moduleType: 'verduleria',
      name: 'Zanahorias',
      description: 'Zanahorias frescas y dulces, ricas en vitamina A',
      price: 600,
      category: 'Verduras',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 25,
      minOrderQuantity: 1,
      maxOrderQuantity: 6,
      tags: ['fresco', 'dulce', 'vitaminas'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '5',
      businessId,
      moduleType: 'verduleria',
      name: 'Bananas',
      description: 'Bananas maduras y dulces, perfectas para el desayuno',
      price: 900,
      category: 'Frutas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 35,
      minOrderQuantity: 1,
      maxOrderQuantity: 12,
      tags: ['dulce', 'energético', 'potasio'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '6',
      businessId,
      moduleType: 'verduleria',
      name: 'Cebollas',
      description: 'Cebollas frescas para cocinar y condimentar',
      price: 400,
      category: 'Verduras',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 20,
      minOrderQuantity: 1,
      maxOrderQuantity: 8,
      tags: ['fresco', 'condimento', 'cocina'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    }
  ];

  // Ensaladas - Datos específicos del proyecto Agos-Verduras-v3
  const ensaladaProducts: Product[] = [
    {
      id: '7',
      businessId,
      moduleType: 'ensaladas',
      name: 'Ensalada César',
      description: 'Lechuga romana, crutones, parmesano y aderezo César clásico',
      detailedDescription: 'Una ensalada clásica y elegante con lechuga romana fresca, crutones dorados, queso parmesano rallado y nuestro aderezo César casero. Perfecta para quienes buscan un sabor tradicional y delicioso.',
      price: 1200,
      category: 'Clásicas',
      images: ['https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'],
      isAvailable: true,
      stockQuantity: 15,
      minOrderQuantity: 1,
      maxOrderQuantity: 5,
      tags: ['clásica', 'pollo', 'queso'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '8',
      businessId,
      moduleType: 'ensaladas',
      name: 'Ensalada Mediterránea',
      description: 'Tomates, pepinos, aceitunas, queso feta y aderezo de oliva',
      price: 2200,
      category: 'Ensaladas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 12,
      minOrderQuantity: 1,
      maxOrderQuantity: 5,
      tags: ['mediterránea', 'fresca', 'queso feta'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '9',
      businessId,
      moduleType: 'ensaladas',
      name: 'Ensalada de Quinoa',
      description: 'Quinoa, vegetales frescos, aguacate y aderezo de limón',
      price: 2800,
      category: 'Ensaladas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 10,
      minOrderQuantity: 1,
      maxOrderQuantity: 5,
      tags: ['saludable', 'quinoa', 'superfood'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    }
  ];

  // Peluquería
  const peluqueriaProducts: Product[] = [
    {
      id: '10',
      businessId,
      moduleType: 'peluqueria',
      name: 'Corte de Cabello',
      description: 'Corte profesional con lavado y secado incluido',
      price: 3500,
      category: 'Servicios',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 20,
      minOrderQuantity: 1,
      maxOrderQuantity: 1,
      tags: ['corte', 'profesional', 'lavado'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '11',
      businessId,
      moduleType: 'peluqueria',
      name: 'Tintura',
      description: 'Tintura profesional con productos de calidad',
      price: 8000,
      category: 'Servicios',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 15,
      minOrderQuantity: 1,
      maxOrderQuantity: 1,
      tags: ['tintura', 'color', 'profesional'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '12',
      businessId,
      moduleType: 'peluqueria',
      name: 'Peinado para Eventos',
      description: 'Peinado especial para bodas, cumpleaños y eventos',
      price: 12000,
      category: 'Servicios',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 8,
      minOrderQuantity: 1,
      maxOrderQuantity: 1,
      tags: ['eventos', 'especial', 'peinado'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    }
  ];

  // Restaurante
  const restauranteProducts: Product[] = [
    {
      id: '13',
      businessId,
      moduleType: 'restaurante',
      name: 'Milanesa con Papas',
      description: 'Milanesa de carne con papas fritas caseras',
      price: 4500,
      category: 'Platos Principales',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 25,
      minOrderQuantity: 1,
      maxOrderQuantity: 3,
      tags: ['clásico', 'carne', 'papas'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '14',
      businessId,
      moduleType: 'restaurante',
      name: 'Pizza Margherita',
      description: 'Pizza con tomate, mozzarella y albahaca fresca',
      price: 3200,
      category: 'Pizzas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 20,
      minOrderQuantity: 1,
      maxOrderQuantity: 5,
      tags: ['pizza', 'clásica', 'queso'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    },
    {
      id: '15',
      businessId,
      moduleType: 'restaurante',
      name: 'Empanadas de Carne',
      description: 'Empanadas caseras rellenas de carne picada',
      price: 1800,
      category: 'Entradas',
      images: ['/api/placeholder/300/200'],
      isAvailable: true,
      stockQuantity: 30,
      minOrderQuantity: 1,
      maxOrderQuantity: 12,
      tags: ['empanadas', 'carne', 'caseras'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true
    }
  ];

  if (moduleType === 'ensaladas') {
    return ensaladaProducts;
  } else if (moduleType === 'peluqueria') {
    return peluqueriaProducts;
  } else if (moduleType === 'restaurante') {
    return restauranteProducts;
  } else {
    return baseProducts;
  }
}
