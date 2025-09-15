import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, User, Business } from '../types';

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post('/auth/register', { email, password });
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

  async setAuthToken(token: string): Promise<void> {
    await AsyncStorage.setItem('authToken', token);
  },

  async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem('authToken');
  },

  async removeAuthToken(): Promise<void> {
    await AsyncStorage.removeItem('authToken');
    await AsyncStorage.removeItem('user');
  },

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getAuthToken();
    return !!token;
  }
};
