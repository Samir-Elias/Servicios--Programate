import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types/auth';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
// Vistas de Cliente
import VerduleriaMarcioApp from './VerduleriaMarcioApp';
import PeluqueriaCarlosApp from './PeluqueriaCarlosApp';
import EnsaladasAnaApp from './EnsaladasAnaApp';
import MenuInteractivoApp from './MenuInteractivoApp';
// Vistas de Proveedor
import VerduleriaMarcioProviderApp from './VerduleriaMarcioProviderApp';
import PeluqueriaCarlosProviderApp from './PeluqueriaCarlosProviderApp';
import EnsaladasAnaProviderApp from './EnsaladasAnaProviderApp';
import MenuInteractivoProviderApp from './MenuInteractivoProviderApp';

type BusinessAppScreenRouteProp = RouteProp<RootStackParamList, 'BusinessApp'>;

const BusinessAppScreen: React.FC = () => {
  const route = useRoute<BusinessAppScreenRouteProp>();
  const { user } = useAuth();
  const businessId = route.params?.businessId || 'verduleria-marcio';
  const [currentBusinessId, setCurrentBusinessId] = useState<string>(businessId);

  // Actualizar businessId cuando cambie el parámetro de navegación
  useEffect(() => {
    setCurrentBusinessId(businessId);
  }, [businessId]);

  // Función para cambiar de negocio desde el badge flotante
  const handleBusinessChange = (newBusinessId: string) => {
    setCurrentBusinessId(newBusinessId);
  };

  // Renderizar la app específica según el negocio seleccionado y el rol del usuario
  const renderBusinessApp = () => {
    const isProvider = user?.role === UserRole.PROVIDER;
    
    switch (currentBusinessId) {
      case 'verduleria-marcio':
        return isProvider ? <VerduleriaMarcioProviderApp /> : <VerduleriaMarcioApp />;
      case 'peluqueria-carlos':
        return isProvider ? <PeluqueriaCarlosProviderApp /> : <PeluqueriaCarlosApp />;
      case 'ensaladas-ana':
        return isProvider ? <EnsaladasAnaProviderApp /> : <EnsaladasAnaApp />;
      case 'menu-interactivo':
        return isProvider ? <MenuInteractivoProviderApp /> : <MenuInteractivoApp />;
      default:
        return (
          <View style={styles.defaultContainer}>
            <Text variant="headlineMedium" style={styles.defaultTitle}>
              🏪 Bienvenido a prograMate
            </Text>
            <Text variant="bodyLarge" style={styles.defaultSubtitle}>
              Selecciona un negocio para comenzar
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      {renderBusinessApp()}
      
      {/* Badge flotante para cambiar entre negocios */}
      <FloatingNavigationBadge onBusinessChange={handleBusinessChange} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  defaultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  defaultTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#22c55e',
    fontWeight: 'bold',
  },
  defaultSubtitle: {
    textAlign: 'center',
    color: '#6b7280',
  },
});

export default BusinessAppScreen;