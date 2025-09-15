import api from './api';
import { Business } from '../types';

export const businessService = {
  async getMyBusinesses(): Promise<Business[]> {
    const response = await api.get('/businesses/my-businesses');
    return response.data;
  },

  async getBusinessById(id: string): Promise<Business> {
    const response = await api.get(`/public/businesses/${id}`);
    return response.data;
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
    const response = await api.get('/public/businesses/verified');
    return response.data.businesses || [];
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
