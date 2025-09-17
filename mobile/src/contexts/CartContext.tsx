import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Product } from '../types';

const CART_STORAGE_KEY = '@cart_items';

// Estado inicial del carrito
interface CartState {
  items: { [key: string]: CartItem };
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  items: {},
  loading: false,
  error: null,
};

// Tipos de acciones
const CART_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  LOAD_CART: 'LOAD_CART',
  UPDATE_ITEM_NOTE: 'UPDATE_ITEM_NOTE',
  UPDATE_NOTES: 'UPDATE_NOTES',
} as const;

// Reducer para manejar el estado del carrito
const cartReducer = (state: CartState, action: any): CartState => {
  switch (action.type) {
    case CART_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    
    case CART_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    
    case CART_ACTIONS.ADD_ITEM:
      const itemToAdd = action.payload;
      const itemKey = itemToAdd.cartId || itemToAdd.id;
      const existingItem = state.items[itemKey];
      
      return {
        ...state,
        items: {
          ...state.items,
          [itemKey]: {
            ...itemToAdd,
            quantity: existingItem ? existingItem.quantity + 1 : 1,
            note: existingItem?.note || '',
          },
        },
        loading: false,
      };
    
    case CART_ACTIONS.REMOVE_ITEM:
      const itemId = action.payload;
      const currentItem = state.items[itemId];
      
      if (!currentItem) return state;
      
      if (currentItem.quantity <= 1) {
        const newItems = { ...state.items };
        delete newItems[itemId];
        return {
          ...state,
          items: newItems,
          loading: false,
        };
      }
      
      return {
        ...state,
        items: {
          ...state.items,
          [itemId]: {
            ...currentItem,
            quantity: currentItem.quantity - 1,
          },
        },
        loading: false,
      };
    
    case CART_ACTIONS.UPDATE_QUANTITY:
      const { id, quantity } = action.payload;
      
      if (quantity <= 0) {
        const newItems = { ...state.items };
        delete newItems[id];
        return {
          ...state,
          items: newItems,
          loading: false,
        };
      }
      
      return {
        ...state,
        items: {
          ...state.items,
          [id]: {
            ...state.items[id],
            quantity,
          },
        },
        loading: false,
      };

    case CART_ACTIONS.UPDATE_ITEM_NOTE:
      const { productId, note } = action.payload;
      return {
        ...state,
        items: {
          ...state.items,
          [productId]: {
            ...state.items[productId],
            note,
          },
        },
      };

    case CART_ACTIONS.UPDATE_NOTES:
      return {
        ...state,
        notes: action.payload,
      };
    
    case CART_ACTIONS.CLEAR_CART:
      return {
        ...state,
        items: {},
        loading: false,
      };
    
    case CART_ACTIONS.LOAD_CART:
      return {
        ...state,
        items: action.payload,
        loading: false,
      };
    
    default:
      return state;
  }
};

// Crear el contexto
const CartContext = createContext<{
  state: CartState;
  addToCart: (item: Product, quantity?: number, note?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateItemNote: (productId: string, note: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItems: () => { [key: string]: CartItem };
  isInCart: (itemId: string) => boolean;
  getCartItem: (itemId: string) => CartItem | undefined;
  getCartSummary: () => {
    totalItems: number;
    totalPrice: number;
    items: CartItem[];
  };
} | null>(null);

// Proveedor del contexto
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Cargar carrito desde AsyncStorage al iniciar
  useEffect(() => {
    loadCart();
  }, []);

  // Guardar carrito en AsyncStorage cuando cambie
  useEffect(() => {
    saveCart();
  }, [state.items]);

  // Función para cargar carrito desde almacenamiento local
  const loadCart = async () => {
    try {
      dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true });
      
      const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        const cartData = JSON.parse(storedCart);
        dispatch({ type: CART_ACTIONS.LOAD_CART, payload: cartData });
      }
    } catch (error) {
      console.error('Error al cargar el carrito:', error);
      dispatch({ type: CART_ACTIONS.SET_ERROR, payload: 'Error al cargar el carrito' });
    }
  };

  // Función para guardar carrito en AsyncStorage
  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch (error) {
      console.error('Error al guardar el carrito:', error);
    }
  };

  // Función para agregar item al carrito
  const addToCart = (item: Product, quantity: number = 1, note: string = '') => {
    try {
      const cartItem: CartItem = {
        product: item,
        quantity,
        selectedVariants: [],
        customizations: {},
        note,
      };
      dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: cartItem });
    } catch (error) {
      console.error('Error al agregar item:', error);
      dispatch({ type: CART_ACTIONS.SET_ERROR, payload: 'Error al agregar item al carrito' });
    }
  };

  // Función para remover item del carrito
  const removeFromCart = (itemId: string) => {
    try {
      dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: itemId });
    } catch (error) {
      console.error('Error al remover item:', error);
      dispatch({ type: CART_ACTIONS.SET_ERROR, payload: 'Error al remover item del carrito' });
    }
  };

  // Función para actualizar cantidad de un item
  const updateQuantity = (itemId: string, quantity: number) => {
    try {
      dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { id: itemId, quantity } });
    } catch (error) {
      console.error('Error al actualizar cantidad:', error);
      dispatch({ type: CART_ACTIONS.SET_ERROR, payload: 'Error al actualizar cantidad' });
    }
  };

  // Función para actualizar nota de un item
  const updateItemNote = (productId: string, note: string) => {
    try {
      dispatch({ type: CART_ACTIONS.UPDATE_ITEM_NOTE, payload: { productId, note } });
    } catch (error) {
      console.error('Error al actualizar nota:', error);
    }
  };

  // Función para limpiar carrito
  const clearCart = () => {
    try {
      dispatch({ type: CART_ACTIONS.CLEAR_CART });
    } catch (error) {
      console.error('Error al limpiar carrito:', error);
      dispatch({ type: CART_ACTIONS.SET_ERROR, payload: 'Error al limpiar carrito' });
    }
  };

  // Función para obtener cantidad de un item específico
  const getItemQuantity = (itemId: string): number => {
    return state.items[itemId]?.quantity || 0;
  };

  // Función para obtener total de items
  const getTotalItems = (): number => {
    return Object.values(state.items).reduce((sum, item) => sum + item.quantity, 0);
  };

  // Función para obtener precio total
  const getTotalPrice = (): number => {
    return Object.values(state.items).reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  // Función para obtener todos los items
  const getItems = () => {
    return state.items;
  };

  // Función para verificar si un item está en el carrito
  const isInCart = (itemId: string): boolean => {
    return !!state.items[itemId];
  };

  // Función para obtener un item específico del carrito
  const getCartItem = (itemId: string): CartItem | undefined => {
    return state.items[itemId];
  };

  // Función para obtener resumen del carrito
  const getCartSummary = () => {
    const items = Object.values(state.items);
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    return {
      totalItems,
      totalPrice,
      items,
    };
  };

  // Valor del contexto
  const value = {
    state,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateItemNote,
    clearCart,
    getItemQuantity,
    getTotalItems,
    getTotalPrice,
    getItems,
    isInCart,
    getCartItem,
    getCartSummary,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

export default CartContext;