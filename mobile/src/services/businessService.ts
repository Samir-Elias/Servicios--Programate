import api from './api';
import { Business } from '../types';

export const businessService = {
  async getMyBusinesses(): Promise<Business[]> {
    const response = await api.get('/businesses/my-businesses');
    return response.data;
  },

  async getBusinessById(id: string): Promise<Business> {
    try {
      const response = await api.get(`/public/businesses/${id}`);
      return response.data;
    } catch (error) {
      console.log('Error obteniendo negocio:', error);
      // Retornar datos mock si falla
      return {
        id: id,
        name: 'Negocio de Ejemplo',
        description: 'Descripción del negocio',
        ownerId: 'owner1',
        businessType: 'verduleria',
        modules: ['verduleria'],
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
  },

  async getBusinessByQrCode(qrCode: string): Promise<Business> {
    const response = await api.get(`/businesses/qr/${qrCode}`);
    return response.data;
  },

  async getBusinessesByType(businessType: string): Promise<Business[]> {
    const response = await api.get(`/businesses/type/${businessType}`);
    return response.data;
  },

  async getBusinessesByModule(module: string): Promise<Business[]> {
    const response = await api.get(`/businesses/module/${module}`);
    return response.data;
  },

  async searchBusinesses(name: string): Promise<Business[]> {
    const response = await api.get(`/businesses/search?name=${encodeURIComponent(name)}`);
    return response.data;
  },

  async updateBusiness(id: string, businessData: any): Promise<Business> {
    const response = await api.put(`/businesses/${id}`, businessData);
    return response.data;
  },

  async deleteBusiness(id: string): Promise<void> {
    await api.delete(`/businesses/${id}`);
  },

  async getVerifiedBusinesses(): Promise<Business[]> {
    try {
      const response = await api.get('/public/businesses/verified');
      return response.data.businesses || [];
    } catch (error) {
      console.log('Error conectando al backend:', error);
      console.log('Backend no disponible, usando datos mock');
      // Return comprehensive mock data for development
      return [
        {
          id: '1',
          name: 'Verdulería Fresca',
          description: 'Frutas y verduras frescas de la huerta',
          ownerId: 'owner1',
          businessType: 'verduleria',
          modules: ['verduleria'],
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          address: {
            street: 'Av. Principal 123',
            city: 'Buenos Aires',
            state: 'CABA',
            zipCode: '1000',
            country: 'Argentina'
          },
          contactInfo: {
            phone: '+54 11 1234-5678',
            email: 'info@verduleriafresca.com',
            whatsapp: '+54 11 1234-5678'
          }
        },
        {
          id: '2',
          name: 'Peluquería Estilo',
          description: 'Servicios de belleza y estética profesional',
          ownerId: 'owner2',
          businessType: 'peluqueria',
          modules: ['peluqueria', 'reservas'],
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          address: {
            street: 'Calle Belleza 456',
            city: 'Buenos Aires',
            state: 'CABA',
            zipCode: '1001',
            country: 'Argentina'
          },
          contactInfo: {
            phone: '+54 11 2345-6789',
            email: 'info@peluqueriaestilo.com',
            whatsapp: '+54 11 2345-6789'
          }
        },
        {
          id: '3',
          name: 'Restaurante Sabores',
          description: 'Comida casera y platos tradicionales',
          ownerId: 'owner3',
          businessType: 'restaurante',
          modules: ['restaurante', 'reservas'],
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          address: {
            street: 'Plaza Central 789',
            city: 'Buenos Aires',
            state: 'CABA',
            zipCode: '1002',
            country: 'Argentina'
          },
          contactInfo: {
            phone: '+54 11 3456-7890',
            email: 'info@restaurantesabores.com',
            whatsapp: '+54 11 3456-7890'
          }
        },
        {
          id: '4',
          name: 'Ensaladas Verdes',
          description: 'Ensaladas frescas y saludables',
          ownerId: 'owner4',
          businessType: 'ensaladas',
          modules: ['ensaladas', 'reservas'],
          isVerified: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
          address: {
            street: 'Av. Salud 321',
            city: 'Buenos Aires',
            state: 'CABA',
            zipCode: '1003',
            country: 'Argentina'
          },
          contactInfo: {
            phone: '+54 11 4567-8901',
            email: 'info@ensaladasverdes.com',
            whatsapp: '+54 11 4567-8901'
          }
        }
      ];
    }
  },

  async generateQrCode(id: string): Promise<{ qrCode: string }> {
    const response = await api.get(`/businesses/${id}/qr`);
    return response.data;
  },

  async generateModuleQrCode(id: string, moduleType: string): Promise<{ qrCode: string }> {
    const response = await api.get(`/businesses/${id}/module/${moduleType}/qr`);
    return response.data;
  }
};
