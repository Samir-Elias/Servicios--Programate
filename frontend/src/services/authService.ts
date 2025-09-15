import api from './api';
import { AuthResponse, User } from '../types';

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/public/login', { email, password });
    return response.data;
  },

  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/test/register', { email, password });
    return response.data;
  },

  async loginWithGoogle(googleData: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
  }): Promise<AuthResponse> {
    const response = await api.post('/auth/google', googleData);
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/auth/me');
    return response.data;
  },

  async updateFcmToken(fcmToken: string): Promise<void> {
    await api.post('/auth/fcm-token', { fcmToken });
  },

  async registerBusiness(businessData: {
    name: string;
    description: string;
    businessType: string;
    modules: string[];
    address?: any;
    contactInfo?: any;
    settings?: any;
  }): Promise<{ message: string; businessId: string }> {
    const response = await api.post('/auth/register-business', businessData);
    return response.data;
  },

  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
  },

  getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  },

  removeAuthToken(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }
};
