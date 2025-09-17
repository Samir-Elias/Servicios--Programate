import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

interface ReservaItem {
  id: string;
  service: Product;
  date: string; // ISO string
  time: string; // HH:MM format
  duration: number; // in minutes
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

interface PeluqueriaReservasContextType {
  reservas: ReservaItem[];
  addReserva: (service: Product, date: string, time: string, duration: number, notes?: string) => void;
  updateReserva: (id: string, updates: Partial<ReservaItem>) => void;
  cancelReserva: (id: string) => void;
  getReservasByDate: (date: string) => ReservaItem[];
  getAvailableTimes: (date: string, duration: number) => string[];
  clearReservas: () => void;
  getTotalReservas: () => number;
  getReservasSummary: () => {
    reservas: ReservaItem[];
    totalReservas: number;
    pendingReservas: number;
    confirmedReservas: number;
  };
}

const PeluqueriaReservasContext = createContext<PeluqueriaReservasContextType | undefined>(undefined);

const STORAGE_KEY = 'peluqueria_reservas';

export const PeluqueriaReservasProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [reservas, setReservas] = useState<ReservaItem[]>([]);

  // Cargar reservas al inicializar
  useEffect(() => {
    loadReservas();
  }, []);

  // Guardar reservas cuando cambien
  useEffect(() => {
    saveReservas();
  }, [reservas]);

  const loadReservas = async () => {
    try {
      const savedReservas = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedReservas) {
        setReservas(JSON.parse(savedReservas));
      }
    } catch (error) {
      console.error('Error cargando reservas de peluquería:', error);
    }
  };

  const saveReservas = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
    } catch (error) {
      console.error('Error guardando reservas de peluquería:', error);
    }
  };

  const addReserva = (service: Product, date: string, time: string, duration: number, notes?: string) => {
    const newReserva: ReservaItem = {
      id: `reserva-${Date.now()}`,
      service,
      date,
      time,
      duration,
      notes,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setReservas(prevReservas => [...prevReservas, newReserva]);
  };

  const updateReserva = (id: string, updates: Partial<ReservaItem>) => {
    setReservas(prevReservas =>
      prevReservas.map(reserva =>
        reserva.id === id ? { ...reserva, ...updates } : reserva
      )
    );
  };

  const cancelReserva = (id: string) => {
    updateReserva(id, { status: 'cancelled' });
  };

  const getReservasByDate = (date: string) => {
    return reservas.filter(reserva => reserva.date === date);
  };

  const getAvailableTimes = (date: string, duration: number) => {
    const workingHours = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'];
    const reservasDelDia = getReservasByDate(date).filter(r => r.status !== 'cancelled');
    
    const availableTimes = workingHours.filter(time => {
      const timeInMinutes = timeToMinutes(time);
      const endTime = timeInMinutes + duration;
      
      // Verificar si hay conflicto con reservas existentes
      return !reservasDelDia.some(reserva => {
        const reservaStart = timeToMinutes(reserva.time);
        const reservaEnd = reservaStart + reserva.duration;
        
        return (timeInMinutes < reservaEnd && endTime > reservaStart);
      });
    });

    return availableTimes;
  };

  const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const clearReservas = () => {
    setReservas([]);
  };

  const getTotalReservas = () => {
    return reservas.length;
  };

  const getReservasSummary = () => {
    return {
      reservas,
      totalReservas: reservas.length,
      pendingReservas: reservas.filter(r => r.status === 'pending').length,
      confirmedReservas: reservas.filter(r => r.status === 'confirmed').length,
    };
  };

  const value: PeluqueriaReservasContextType = {
    reservas,
    addReserva,
    updateReserva,
    cancelReserva,
    getReservasByDate,
    getAvailableTimes,
    clearReservas,
    getTotalReservas,
    getReservasSummary,
  };

  return (
    <PeluqueriaReservasContext.Provider value={value}>
      {children}
    </PeluqueriaReservasContext.Provider>
  );
};

export const usePeluqueriaReservas = () => {
  const context = useContext(PeluqueriaReservasContext);
  if (context === undefined) {
    throw new Error('usePeluqueriaReservas must be used within a PeluqueriaReservasProvider');
  }
  return context;
};
