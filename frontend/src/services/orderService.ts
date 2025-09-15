import api from './api';
import { Order, OrderStatus } from '../types';

export const orderService = {
  async createOrder(order: Omit<Order, 'id' | 'orderNumber' | 'status' | 'createdAt' | 'updatedAt' | 'isActive'>): Promise<Order> {
    const response = await api.post('/orders', order);
    return response.data;
  },

  async getOrdersByBusiness(businessId: string): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}`);
    return response.data;
  },

  async getMyOrders(): Promise<Order[]> {
    const response = await api.get('/orders/my-orders');
    return response.data;
  },

  async getOrdersByStatus(businessId: string, status: OrderStatus): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/status/${status}`);
    return response.data;
  },

  async getPendingOrders(businessId: string): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/pending`);
    return response.data;
  },

  async getOrdersByModule(businessId: string, moduleType: string): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/module/${moduleType}`);
    return response.data;
  },

  async getOrderById(id: string): Promise<Order> {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  async getOrderByNumber(orderNumber: string): Promise<Order> {
    const response = await api.get(`/orders/number/${orderNumber}`);
    return response.data;
  },

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
    const response = await api.put(`/orders/${id}/status`, { status });
    return response.data;
  },

  async updateOrder(id: string, order: Partial<Order>): Promise<Order> {
    const response = await api.put(`/orders/${id}`, order);
    return response.data;
  },

  async cancelOrder(id: string): Promise<void> {
    await api.delete(`/orders/${id}`);
  },

  async getOrdersByDateRange(businessId: string, startDate: string, endDate: string): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/date-range?startDate=${startDate}&endDate=${endDate}`);
    return response.data;
  },

  async getScheduledOrders(businessId: string, startTime: string, endTime: string): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/scheduled?startTime=${startTime}&endTime=${endTime}`);
    return response.data;
  },

  async getRecentOrders(businessId: string, hours: number = 24): Promise<Order[]> {
    const response = await api.get(`/orders/business/${businessId}/recent?hours=${hours}`);
    return response.data;
  },

  async getOrderStats(businessId: string): Promise<Record<string, number>> {
    const response = await api.get(`/orders/business/${businessId}/stats`);
    return response.data;
  }
};
