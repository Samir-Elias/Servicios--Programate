import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import BusinessScreen from '../screens/BusinessScreen';
import ModuleScreen from '../screens/ModuleScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import OrderDetailScreen from '../screens/OrderDetailScreen';
import LoadingScreen from '../screens/LoadingScreen';
import VerduleriaModuleScreen from '../screens/VerduleriaModuleScreen';
import EnsaladasModuleScreen from '../screens/EnsaladasModuleScreen';
import PeluqueriaModuleScreen from '../screens/PeluqueriaModuleScreen';
import RestauranteModuleScreen from '../screens/RestauranteModuleScreen';
import AIChatScreen from '../screens/AIChatScreen';
import InteractiveMenuScreen from '../screens/InteractiveMenuScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import BusinessStoreScreen from '../screens/BusinessStoreScreen';
import BusinessAppScreen from '../screens/BusinessAppScreen';
import ProviderDashboardScreen from '../screens/ProviderDashboardScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import VerduleriaMarcioApp from '../screens/VerduleriaMarcioApp';
import PeluqueriaCarlosApp from '../screens/PeluqueriaCarlosApp';
import EnsaladasAnaApp from '../screens/EnsaladasAnaApp';
import MenuInteractivoApp from '../screens/MenuInteractivoApp';
// Provider Apps
import VerduleriaMarcioProviderApp from '../screens/VerduleriaMarcioProviderApp';
import PeluqueriaCarlosProviderApp from '../screens/PeluqueriaCarlosProviderApp';
import EnsaladasAnaProviderApp from '../screens/EnsaladasAnaProviderApp';
import MenuInteractivoProviderApp from '../screens/MenuInteractivoProviderApp';

const Stack = createStackNavigator<RootStackParamList>();

const MainNavigator: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
        <Stack.Navigator
          initialRouteName={user ? (user.role === 'PROVIDER' ? 'ProviderDashboard' : user.role === 'ADMIN' ? 'AdminDashboard' : 'BusinessApp') : 'BusinessApp'}
          screenOptions={{
            headerStyle: {
              backgroundColor: '#22c55e',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
      {user ? (
        // Authenticated screens
        <>
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'prograMate' }}
          />
          <Stack.Screen 
            name="BusinessApp" 
            component={BusinessAppScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="ProviderDashboard" 
            component={ProviderDashboardScreen} 
            options={{ title: 'Mi Negocio' }}
          />
          <Stack.Screen 
            name="Dashboard" 
            component={DashboardScreen} 
            options={{ title: 'Dashboard' }}
          />
          <Stack.Screen 
            name="Business" 
            component={BusinessScreen} 
            options={{ title: 'Negocio' }}
          />
          <Stack.Screen 
            name="BusinessStore" 
            component={BusinessStoreScreen} 
            options={{ title: 'Tienda' }}
          />
          <Stack.Screen 
            name="Module" 
            component={ModuleScreen} 
            options={{ title: 'Catálogo' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ title: 'Mi Carrito' }}
          />
          <Stack.Screen 
            name="Profile" 
            component={ProfileScreen} 
            options={{ title: 'Mi Perfil' }}
          />
          <Stack.Screen 
            name="QRScanner" 
            component={QRScannerScreen} 
            options={{ title: 'Escanear QR' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetailScreen} 
            options={{ title: 'Detalle del Producto' }}
          />
          <Stack.Screen 
            name="OrderDetail" 
            component={OrderDetailScreen} 
            options={{ title: 'Detalle del Pedido' }}
          />
          <Stack.Screen 
            name="VerduleriaModule" 
            component={VerduleriaModuleScreen} 
            options={{ title: 'Verdulería' }}
          />
          <Stack.Screen 
            name="EnsaladasModule" 
            component={EnsaladasModuleScreen} 
            options={{ title: 'Ensaladas' }}
          />
          <Stack.Screen 
            name="PeluqueriaModule" 
            component={PeluqueriaModuleScreen} 
            options={{ title: 'Peluquería' }}
          />
          <Stack.Screen 
            name="RestauranteModule" 
            component={RestauranteModuleScreen} 
            options={{ title: 'Restaurante' }}
          />
          <Stack.Screen 
            name="AIChat" 
            component={AIChatScreen} 
            options={{ title: 'Asistente IA' }}
          />
          <Stack.Screen 
            name="InteractiveMenu" 
            component={InteractiveMenuScreen} 
            options={{ title: 'Menú Interactivo' }}
          />
        </>
      ) : (
        // Unauthenticated screens
        <>
          <Stack.Screen 
            name="BusinessApp" 
            component={BusinessAppScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'prograMate' }}
          />
          <Stack.Screen 
            name="RoleSelection" 
            component={RoleSelectionScreen} 
            options={{ title: 'Seleccionar Rol' }}
          />
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ title: 'Iniciar Sesión' }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen} 
            options={{ title: 'Registrarse' }}
          />
          <Stack.Screen 
            name="Business" 
            component={BusinessScreen} 
            options={{ title: 'Negocio' }}
          />
          <Stack.Screen 
            name="BusinessStore" 
            component={BusinessStoreScreen} 
            options={{ title: 'Tienda' }}
          />
          <Stack.Screen 
            name="Module" 
            component={ModuleScreen} 
            options={{ title: 'Catálogo' }}
          />
          <Stack.Screen 
            name="QRScanner" 
            component={QRScannerScreen} 
            options={{ title: 'Escanear QR' }}
          />
          <Stack.Screen 
            name="VerduleriaModule" 
            component={VerduleriaModuleScreen} 
            options={{ title: 'Verdulería' }}
          />
          <Stack.Screen 
            name="EnsaladasModule" 
            component={EnsaladasModuleScreen} 
            options={{ title: 'Ensaladas' }}
          />
          <Stack.Screen 
            name="PeluqueriaModule" 
            component={PeluqueriaModuleScreen} 
            options={{ title: 'Peluquería' }}
          />
          <Stack.Screen 
            name="RestauranteModule" 
            component={RestauranteModuleScreen} 
            options={{ title: 'Restaurante' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ title: 'Mi Carrito' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetailScreen} 
            options={{ title: 'Detalle del Producto' }}
          />
          <Stack.Screen 
            name="InteractiveMenu" 
            component={InteractiveMenuScreen} 
            options={{ title: 'Menú Interactivo' }}
          />
          {/* New independent business apps */}
          <Stack.Screen 
            name="VerduleriaMarcioApp" 
            component={VerduleriaMarcioApp} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="PeluqueriaCarlosApp" 
            component={PeluqueriaCarlosApp} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="EnsaladasAnaApp" 
            component={EnsaladasAnaApp} 
            options={{ headerShown: false }} 
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default MainNavigator;
