import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Text } from 'react-native';
import { FAB, Card, List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types/auth';
import { RootStackParamList } from '../types';

type FloatingNavigationBadgeNavigationProp = StackNavigationProp<RootStackParamList>;

interface BusinessOption {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string;
}

const businessOptions: BusinessOption[] = [
  {
    id: 'verduleria-marcio',
    name: 'Verdulería Marcio',
    emoji: '🥬',
    color: '#22c55e',
    description: 'Frutas y verduras frescas'
  },
  {
    id: 'peluqueria-carlos',
    name: 'Peluquería Carlos',
    emoji: '💇‍♀️',
    color: '#8b5cf6',
    description: 'Cortes y peinados profesionales'
  },
  {
    id: 'ensaladas-ana',
    name: 'Ensaladas Ana',
    emoji: '🥗',
    color: '#10b981',
    description: 'Ensaladas saludables y frescas'
  },
  {
    id: 'menu-interactivo',
    name: 'Menú Interactivo',
    emoji: '🤖',
    color: '#f59e0b',
    description: 'Modifica precios con IA'
  }
];

interface FloatingNavigationBadgeProps {
  onBusinessChange?: (businessId: string) => void;
}

const FloatingNavigationBadge: React.FC<FloatingNavigationBadgeProps> = ({ onBusinessChange }) => {
  const navigation = useNavigation<FloatingNavigationBadgeNavigationProp>();
  const { user } = useAuth();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleBusinessSelect = (businessId: string) => {
    setIsModalVisible(false);
    
    if (onBusinessChange) {
      // Si hay una función de cambio, usarla (para BusinessAppScreen)
      onBusinessChange(businessId);
    } else {
      // Si no, navegar normalmente
      navigation.navigate('BusinessApp', { businessId });
    }
  };

  const openModal = () => {
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  // Filtrar opciones según el rol del usuario
  const getAvailableBusinesses = () => {
    if (user?.role === UserRole.PROVIDER) {
      // Los proveedores ven sus propios negocios
      return businessOptions.filter(business => 
        business.id.includes('marcio') || 
        business.id.includes('carlos') || 
        business.id.includes('ana') ||
        business.id.includes('interactivo')
      );
    } else {
      // Los clientes ven todos los negocios
      return businessOptions;
    }
  };

  return (
    <>
      {/* Badge Flotante */}
      <FAB
        icon="store"
        style={styles.floatingBadge}
        onPress={openModal}
        label="Cambiar Negocio"
        size="medium"
      />

      {/* Modal de Selección */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🏪 Seleccionar Negocio</Text>
              <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.businessList}>
              {getAvailableBusinesses().map((business) => (
                <TouchableOpacity
                  key={business.id}
                  style={[styles.businessOption, { borderLeftColor: business.color }]}
                  onPress={() => handleBusinessSelect(business.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.businessInfo}>
                    <Text style={styles.businessEmoji}>{business.emoji}</Text>
                    <View style={styles.businessDetails}>
                      <Text style={styles.businessName}>{business.name}</Text>
                      <Text style={styles.businessDescription}>{business.description}</Text>
                    </View>
                  </View>
                  <Text style={styles.arrowIcon}>→</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={closeModal}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  floatingBadge: {
    position: 'absolute',
    margin: 16,
    right: 0,
    top: 100, // Posicionado debajo del header
    backgroundColor: '#22c55e',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#111827',
    fontSize: 18,
    fontWeight: 'bold',
  },
  businessList: {
    padding: 20,
  },
  businessOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  businessInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  businessEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  businessDetails: {
    flex: 1,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  businessDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  arrowIcon: {
    fontSize: 20,
    color: '#6b7280',
    marginLeft: 12,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  cancelButton: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
});

export default FloatingNavigationBadge;