import api from './api';
import { Product } from '../types';

export const productService = {
  async getProductsByBusiness(businessId: string): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}`);
    return response.data;
  },

  async getProductsByBusinessAndModule(businessId: string, moduleType: string): Promise<Product[]> {
    const response = await api.get(`/public/products/business/${businessId}/module/${moduleType}`);
    return response.data.products || [];
  },

  async getProductsByCategory(businessId: string, category: string): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/category/${category}`);
    return response.data;
  },

  async getAvailableProducts(businessId: string): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/available`);
    return response.data;
  },

  async searchProducts(businessId: string, query: string): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  async getProductsByPriceRange(businessId: string, minPrice: number, maxPrice: number): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/price-range?minPrice=${minPrice}&maxPrice=${maxPrice}`);
    return response.data;
  },

  async getProductsByTags(businessId: string, tags: string[]): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/tags?${tags.map(tag => `tags=${encodeURIComponent(tag)}`).join('&')}`);
    return response.data;
  },

  async getProductById(id: string): Promise<Product> {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>): Promise<Product> {
    const response = await api.post('/products', product);
    return response.data;
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const response = await api.put(`/products/${id}`, product);
    return response.data;
  },

  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async getLowStockProducts(businessId: string, threshold: number = 10): Promise<Product[]> {
    const response = await api.get(`/products/business/${businessId}/low-stock?threshold=${threshold}`);
    return response.data;
  },

  async getProductCount(businessId: string): Promise<{ count: number }> {
    const response = await api.get(`/products/business/${businessId}/count`);
    return response.data;
  }
};
