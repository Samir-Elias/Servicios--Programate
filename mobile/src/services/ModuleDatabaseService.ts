import AsyncStorage from '@react-native-async-storage/async-storage';

// Configuración de bases de datos por módulo
export const MODULE_DATABASES = {
  VERDULERIA: '@verduleria_db',
  ENSALADAS: '@ensaladas_db', 
  PELUQUERIA: '@peluqueria_db',
  RESTAURANTE: '@restaurante_db',
  RESERVAS: '@reservas_db',
  USERS: '@users_db',
  ORDERS: '@orders_db',
} as const;

export type ModuleType = keyof typeof MODULE_DATABASES;

// Servicio base para manejar bases de datos por módulo
export class ModuleDatabaseService {
  private static instance: ModuleDatabaseService;
  private databases: Map<ModuleType, any> = new Map();

  static getInstance(): ModuleDatabaseService {
    if (!ModuleDatabaseService.instance) {
      ModuleDatabaseService.instance = new ModuleDatabaseService();
    }
    return ModuleDatabaseService.instance;
  }

  // Obtener base de datos de un módulo específico
  async getModuleDatabase(module: ModuleType) {
    if (!this.databases.has(module)) {
      await this.initializeModuleDatabase(module);
    }
    return this.databases.get(module);
  }

  // Inicializar base de datos de un módulo
  private async initializeModuleDatabase(module: ModuleType) {
    const dbKey = MODULE_DATABASES[module];
    const existingData = await AsyncStorage.getItem(dbKey);
    
    const database = {
      // Datos del módulo
      data: existingData ? JSON.parse(existingData) : this.getDefaultModuleData(module),
      
      // Métodos de acceso
      get: (key: string) => this.getData(module, key),
      set: (key: string, value: any) => this.setData(module, key, value),
      update: (key: string, updates: any) => this.updateData(module, key, updates),
      delete: (key: string) => this.deleteData(module, key),
      getAll: () => this.getAllData(module),
      clear: () => this.clearData(module),
      search: (query: any) => this.searchData(module, query),
    };

    this.databases.set(module, database);
    return database;
  }

  // Datos por defecto para cada módulo
  private getDefaultModuleData(module: ModuleType) {
    switch (module) {
      case 'VERDULERIA':
        return {
          products: [],
          categories: ['Verduras', 'Frutas', 'Hierbas', 'Promociones'],
          orders: [],
          settings: {
            businessName: 'Verdulería Fresca',
            deliveryRadius: 5,
            minOrderAmount: 1000,
            deliveryFee: 200,
          }
        };
      
      case 'ENSALADAS':
        return {
          salads: [],
          ingredients: [],
          dressings: [],
          orders: [],
          settings: {
            businessName: 'Ensaladas Verdes',
            preparationTime: 15,
            customizationOptions: true,
          }
        };
      
      case 'PELUQUERIA':
        return {
          services: [],
          professionals: [],
          appointments: [],
          schedules: [],
          settings: {
            businessName: 'Peluquería Estilo',
            workingHours: { start: '09:00', end: '18:00' },
            appointmentDuration: 60,
          }
        };
      
      case 'RESTAURANTE':
        return {
          menu: [],
          categories: ['Entradas', 'Platos Principales', 'Postres', 'Bebidas'],
          orders: [],
          tables: [],
          settings: {
            businessName: 'Restaurante Sabores',
            maxCapacity: 50,
            reservationRequired: true,
          }
        };
      
      case 'RESERVAS':
        return {
          reservations: [],
          timeSlots: [],
          availability: [],
          settings: {
            advanceBookingDays: 30,
            cancellationPolicy: '24 horas',
            confirmationRequired: true,
          }
        };
      
      case 'USERS':
        return {
          users: [],
          profiles: [],
          preferences: [],
          settings: {
            allowGuestOrders: true,
            requirePhoneVerification: true,
          }
        };
      
      case 'ORDERS':
        return {
          orders: [],
          orderHistory: [],
          statuses: ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'],
          settings: {
            autoConfirmOrders: false,
            notificationEnabled: true,
          }
        };
      
      default:
        return {};
    }
  }

  // Métodos de acceso a datos
  private async getData(module: ModuleType, key: string) {
    const db = await this.getModuleDatabase(module);
    return db.data[key];
  }

  private async setData(module: ModuleType, key: string, value: any) {
    const db = await this.getModuleDatabase(module);
    db.data[key] = value;
    await this.saveModuleDatabase(module);
    return value;
  }

  private async updateData(module: ModuleType, key: string, updates: any) {
    const db = await this.getModuleDatabase(module);
    if (Array.isArray(db.data[key])) {
      // Si es un array, buscar por ID y actualizar
      const index = db.data[key].findIndex((item: any) => item.id === updates.id);
      if (index !== -1) {
        db.data[key][index] = { ...db.data[key][index], ...updates };
      }
    } else {
      // Si es un objeto, actualizar directamente
      db.data[key] = { ...db.data[key], ...updates };
    }
    await this.saveModuleDatabase(module);
    return db.data[key];
  }

  private async deleteData(module: ModuleType, key: string) {
    const db = await this.getModuleDatabase(module);
    delete db.data[key];
    await this.saveModuleDatabase(module);
  }

  private async getAllData(module: ModuleType) {
    const db = await this.getModuleDatabase(module);
    return db.data;
  }

  private async clearData(module: ModuleType) {
    const db = await this.getModuleDatabase(module);
    db.data = this.getDefaultModuleData(module);
    await this.saveModuleDatabase(module);
  }

  private async searchData(module: ModuleType, query: any) {
    const db = await this.getModuleDatabase(module);
    const { collection, filters, sort, limit } = query;
    
    let results = db.data[collection] || [];
    
    // Aplicar filtros
    if (filters) {
      results = results.filter((item: any) => {
        return Object.entries(filters).every(([key, value]) => {
          if (typeof value === 'string') {
            return item[key]?.toLowerCase().includes(value.toLowerCase());
          }
          return item[key] === value;
        });
      });
    }
    
    // Aplicar ordenamiento
    if (sort) {
      results.sort((a: any, b: any) => {
        const aVal = a[sort.field];
        const bVal = b[sort.field];
        return sort.order === 'desc' ? bVal - aVal : aVal - bVal;
      });
    }
    
    // Aplicar límite
    if (limit) {
      results = results.slice(0, limit);
    }
    
    return results;
  }

  // Guardar base de datos del módulo
  private async saveModuleDatabase(module: ModuleType) {
    const db = this.databases.get(module);
    if (db) {
      const dbKey = MODULE_DATABASES[module];
      await AsyncStorage.setItem(dbKey, JSON.stringify(db.data));
    }
  }

  // Sincronizar datos entre módulos (para datos compartidos)
  async syncSharedData(sharedKey: string, modules: ModuleType[]) {
    const data = await this.getData('USERS', sharedKey);
    for (const module of modules) {
      await this.setData(module, sharedKey, data);
    }
  }

  // Backup de un módulo específico
  async backupModule(module: ModuleType) {
    const db = await this.getModuleDatabase(module);
    const backup = {
      module,
      timestamp: new Date().toISOString(),
      data: db.data,
    };
    
    const backupKey = `@backup_${module.toLowerCase()}_${Date.now()}`;
    await AsyncStorage.setItem(backupKey, JSON.stringify(backup));
    return backupKey;
  }

  // Restaurar módulo desde backup
  async restoreModule(module: ModuleType, backupKey: string) {
    const backupData = await AsyncStorage.getItem(backupKey);
    if (backupData) {
      const backup = JSON.parse(backupData);
      await this.setData(module, 'data', backup.data);
      return true;
    }
    return false;
  }

  // Obtener estadísticas de un módulo
  async getModuleStats(module: ModuleType) {
    const db = await this.getModuleDatabase(module);
    const stats: any = {};
    
    Object.keys(db.data).forEach(key => {
      if (Array.isArray(db.data[key])) {
        stats[key] = {
          count: db.data[key].length,
          lastUpdated: new Date().toISOString(),
        };
      }
    });
    
    return stats;
  }
}

// Instancia singleton
export const moduleDB = ModuleDatabaseService.getInstance();

// Hooks personalizados para cada módulo
export const useVerduleriaDB = () => moduleDB.getModuleDatabase('VERDULERIA');
export const useEnsaladasDB = () => moduleDB.getModuleDatabase('ENSALADAS');
export const usePeluqueriaDB = () => moduleDB.getModuleDatabase('PELUQUERIA');
export const useRestauranteDB = () => moduleDB.getModuleDatabase('RESTAURANTE');
export const useReservasDB = () => moduleDB.getModuleDatabase('RESERVAS');
export const useUsersDB = () => moduleDB.getModuleDatabase('USERS');
export const useOrdersDB = () => moduleDB.getModuleDatabase('ORDERS');
