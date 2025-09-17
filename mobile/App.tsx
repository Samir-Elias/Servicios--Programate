import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { AuthProvider } from './src/contexts/AuthContext';
import { CartProvider } from './src/contexts/CartContext';
import { VerduleriaCartProvider } from './src/contexts/VerduleriaCartContext';
import { EnsaladasCartProvider } from './src/contexts/EnsaladasCartContext';
import { PeluqueriaReservasProvider } from './src/contexts/PeluqueriaReservasContext';
import { theme } from './src/theme/theme';
import { deepLinkService } from './src/services/DeepLinkService';
import MainNavigator from './src/navigation/MainNavigator';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    // Configurar deep links
    const cleanup = deepLinkService.setupDeepLinkListener(
      // Handler para acceso a negocio
      (businessId: string, moduleType?: string) => {
        console.log('Acceso a negocio:', businessId, moduleType);
        // Aquí navegarías a la pantalla del negocio
        // navigation.navigate('Business', { businessId, moduleType });
      },
      // Handler para acceso a módulo específico
      (businessId: string, moduleType: string) => {
        console.log('Acceso a módulo:', businessId, moduleType);
        // Aquí navegarías directamente al módulo
        // navigation.navigate('Module', { businessId, moduleType });
      }
    );

    return cleanup;
  }, []);

  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <CartProvider>
          <VerduleriaCartProvider>
            <EnsaladasCartProvider>
              <PeluqueriaReservasProvider>
                <NavigationContainer>
                  <MainNavigator />
                  <StatusBar style="auto" />
                </NavigationContainer>
              </PeluqueriaReservasProvider>
            </EnsaladasCartProvider>
          </VerduleriaCartProvider>
        </CartProvider>
      </AuthProvider>
    </PaperProvider>
  );
}
