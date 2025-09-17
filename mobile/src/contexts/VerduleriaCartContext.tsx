import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

interface VerduleriaCartItem {
  product: Product;
  quantity: number; // en kg
  notes?: string;
  cartId: string;
}

interface VerduleriaCartContextType {
  items: VerduleriaCartItem[];
  addToCart: (product: Product, quantity: number, notes?: string) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  updateNotes: (cartId: string, notes: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  getCartSummary: () => {
    items: VerduleriaCartItem[];
    totalPrice: number;
    totalItems: number;
  };
  getCartItem: (productId: string) => VerduleriaCartItem | undefined;
}

const VerduleriaCartContext = createContext<VerduleriaCartContextType | undefined>(undefined);

const STORAGE_KEY = 'verduleria_cart';

export const VerduleriaCartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<VerduleriaCartItem[]>([]);

  // Cargar carrito al inicializar
  useEffect(() => {
    loadCart();
  }, []);

  // Guardar carrito cuando cambie
  useEffect(() => {
    saveCart();
  }, [items]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Error cargando carrito de verdulería:', error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error guardando carrito de verdulería:', error);
    }
  };

  const addToCart = (product: Product, quantity: number, notes?: string) => {
    const cartId = `${product.id}-${Date.now()}`;
    const newItem: VerduleriaCartItem = {
      product,
      quantity,
      notes,
      cartId,
    };

    setItems(prevItems => [...prevItems, newItem]);
  };

  const removeFromCart = (cartId: string) => {
    setItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  const updateNotes = (cartId: string, notes: string) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.cartId === cartId ? { ...item, notes } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartSummary = () => {
    return {
      items,
      totalPrice: getTotalPrice(),
      totalItems: getTotalItems(),
    };
  };

  const getCartItem = (productId: string) => {
    return items.find(item => item.product.id === productId);
  };

  const value: VerduleriaCartContextType = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateNotes,
    clearCart,
    getTotalPrice,
    getTotalItems,
    getCartSummary,
    getCartItem,
  };

  return (
    <VerduleriaCartContext.Provider value={value}>
      {children}
    </VerduleriaCartContext.Provider>
  );
};

export const useVerduleriaCart = () => {
  const context = useContext(VerduleriaCartContext);
  if (context === undefined) {
    throw new Error('useVerduleriaCart must be used within a VerduleriaCartProvider');
  }
  return context;
};
