import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

interface EnsaladasCartItem {
  product: Product;
  quantity: number;
  selectedFlavor?: {
    name: string;
    price: number;
  };
  size?: string;
  notes?: string;
  cartId: string;
}

interface EnsaladasCartContextType {
  items: EnsaladasCartItem[];
  addToCart: (product: Product, quantity: number, selectedFlavor?: any, size?: string, notes?: string) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  updateNotes: (cartId: string, notes: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  getCartSummary: () => {
    items: EnsaladasCartItem[];
    totalPrice: number;
    totalItems: number;
  };
  getCartItem: (productId: string) => EnsaladasCartItem | undefined;
}

const EnsaladasCartContext = createContext<EnsaladasCartContextType | undefined>(undefined);

const STORAGE_KEY = 'ensaladas_cart';

export const EnsaladasCartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<EnsaladasCartItem[]>([]);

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
      console.error('Error cargando carrito de ensaladas:', error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error guardando carrito de ensaladas:', error);
    }
  };

  const addToCart = (product: Product, quantity: number, selectedFlavor?: any, size?: string, notes?: string) => {
    const cartId = `${product.id}-${Date.now()}`;
    const newItem: EnsaladasCartItem = {
      product,
      quantity,
      selectedFlavor,
      size,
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
    return items.reduce((total, item) => {
      const itemPrice = item.selectedFlavor ? item.selectedFlavor.price : item.product.price;
      return total + (itemPrice * item.quantity);
    }, 0);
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

  const value: EnsaladasCartContextType = {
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
    <EnsaladasCartContext.Provider value={value}>
      {children}
    </EnsaladasCartContext.Provider>
  );
};

export const useEnsaladasCart = () => {
  const context = useContext(EnsaladasCartContext);
  if (context === undefined) {
    throw new Error('useEnsaladasCart must be used within a EnsaladasCartProvider');
  }
  return context;
};
