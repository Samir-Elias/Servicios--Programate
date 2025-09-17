export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  roles: string[];
  profileImage?: string;
  isEmailVerified: boolean;
  googleId?: string;
  fcmToken?: string;
}

export interface Business {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  businessType: string;
  modules: string[];
  address?: Address;
  contactInfo?: ContactInfo;
  settings?: BusinessSettings;
  qrCode?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface ContactInfo {
  phone: string;
  email: string;
  website?: string;
  whatsapp?: string;
}

export interface BusinessSettings {
  timezone: string;
  currency: string;
  allowOnlineOrders: boolean;
  allowReservations: boolean;
  workingHours: string;
  workingDays: string[];
}

export interface Product {
  id: string;
  businessId: string;
  moduleType: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  variants?: ProductVariant[];
  attributes?: Record<string, any>;
  isAvailable: boolean;
  stockQuantity?: number;
  minOrderQuantity: number;
  maxOrderQuantity?: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface ProductVariant {
  name: string;
  value: string;
  priceModifier: number;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  businessId: string;
  customerId: string;
  moduleType: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  deliveryInfo?: DeliveryInfo;
  paymentInfo?: PaymentInfo;
  notes?: string;
  scheduledTime?: string;
  completedAt?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PREPARING = 'PREPARING',
  READY = 'READY',
  DELIVERED = 'DELIVERED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedVariants?: ProductVariant[];
  customizations?: Record<string, any>;
}

export interface DeliveryInfo {
  type: 'pickup' | 'delivery' | 'dine_in';
  address?: string;
  phone?: string;
  instructions?: string;
  preferredTime?: string;
  deliveryFee?: number;
}

export interface PaymentInfo {
  method: 'cash' | 'card' | 'digital_wallet';
  status: string;
  transactionId?: string;
  amount: number;
  paidAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: ProductVariant[];
  customizations?: Record<string, any>;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
}

export interface Module {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
  description?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export type RootStackParamList = {
  Home: undefined;
  RoleSelection: undefined;
  Login: { role?: string };
  Register: undefined;
  Dashboard: undefined;
  ProviderDashboard: undefined;
  AdminDashboard: undefined;
  Business: { businessId: string };
  BusinessStore: { businessId: string };
  BusinessApp: { businessId?: string };
  Module: { businessId: string; moduleType: string };
  Cart: undefined;
  Profile: undefined;
  QRScanner: undefined;
  ProductDetail: { product: Product };
  OrderDetail: { orderId: string };
  VerduleriaModule: { businessId: string };
  EnsaladasModule: { businessId: string };
  PeluqueriaModule: { businessId: string };
  RestauranteModule: { businessId: string };
  AIChat: { businessId: string; business: Business };
  InteractiveMenu: { businessId: string; business: Business; isPublic?: boolean };
  // New independent business apps
  VerduleriaMarcioApp: undefined;
  PeluqueriaCarlosApp: undefined;
  EnsaladasAnaApp: undefined;
  MenuInteractivoApp: undefined;
  // Provider business apps
  VerduleriaMarcioProviderApp: undefined;
  PeluqueriaCarlosProviderApp: undefined;
  EnsaladasAnaProviderApp: undefined;
  MenuInteractivoProviderApp: undefined;
};
