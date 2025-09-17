import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import BusinessAppScreen from './BusinessAppScreen';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
      {/* Vista principal del cliente - App de un negocio específico */}
      <BusinessAppScreen />
      
      {/* Badge flotante para navegación entre vistas */}
      <FloatingNavigationBadge />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default HomeScreen;