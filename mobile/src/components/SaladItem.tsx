import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Image, ScrollView } from 'react-native';
import { Product } from '../types';

interface SaladItemProps {
  salad: Product;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
  maxQuantity: number;
}

const SaladItem: React.FC<SaladItemProps> = ({ 
  salad, 
  quantity, 
  onAdd, 
  onRemove, 
  maxQuantity 
}) => {
  const [showDetailModal, setShowDetailModal] = useState(false);

  const getImageSource = () => {
    if (salad.images && salad.images.length > 0) {
      return { uri: salad.images[0] };
    }
    return { uri: 'https://via.placeholder.com/150/cccccc/ffffff?text=Ensalada' };
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(0)}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.imageContainer}
        onPress={() => setShowDetailModal(true)}
        activeOpacity={0.8}
      >
        <Image 
          source={getImageSource()} 
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay}>
          <Text style={styles.expandIcon}>🔍</Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={styles.name}>{salad.name}</Text>
        <Text style={styles.description} numberOfLines={3}>
          {salad.description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.category}>{salad.category}</Text>
          <Text style={styles.price}>{formatPrice(salad.price)}</Text>
        </View>
      </View>
      
      <View style={styles.counterContainer}>
        <TouchableOpacity
          style={[styles.counterButton, quantity === 0 && styles.counterButtonDisabled]}
          onPress={onRemove}
          disabled={quantity === 0}
        >
          <Text style={styles.counterButtonText}>-</Text>
        </TouchableOpacity>
        
        <Text style={styles.counterValue}>{quantity}</Text>
        
        <TouchableOpacity
          style={[styles.counterButton, quantity >= maxQuantity && styles.counterButtonDisabled]}
          onPress={onAdd}
          disabled={quantity >= maxQuantity}
        >
          <Text style={styles.counterButtonText}>+</Text>
        </TouchableOpacity>
        
        {quantity >= maxQuantity && (
          <Text style={styles.limitWarning}>Límite alcanzado</Text>
        )}
      </View>

      {/* Modal de detalle expandido */}
      <Modal
        visible={showDetailModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDetailModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Imagen expandida */}
              <View style={styles.modalImageContainer}>
                <Image 
                  source={getImageSource()} 
                  style={styles.modalImage}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowDetailModal(false)}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              {/* Contenido del modal */}
              <View style={styles.modalBody}>
                <Text style={styles.modalTitle}>{salad.name}</Text>
                <Text style={styles.modalCategory}>{salad.category}</Text>
                <Text style={styles.modalPrice}>{formatPrice(salad.price)}</Text>
                
                <Text style={styles.modalDescriptionTitle}>Descripción</Text>
                <Text style={styles.modalDescription}>
                  {(salad as any).detailedDescription || salad.description}
                </Text>

                {/* Ingredientes destacados */}
                <Text style={styles.modalDescriptionTitle}>Ingredientes principales</Text>
                <Text style={styles.modalDescription}>
                  {salad.description}
                </Text>

                {/* Botones de acción en el modal */}
                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalActionButton, styles.removeButton]}
                    onPress={() => {
                      onRemove();
                      setShowDetailModal(false);
                    }}
                  >
                    <Text style={styles.modalActionButtonText}>-</Text>
                  </TouchableOpacity>
                  
                  <Text style={styles.modalQuantity}>{quantity}</Text>
                  
                  <TouchableOpacity
                    style={[styles.modalActionButton, styles.addButton]}
                    onPress={() => {
                      onAdd();
                      setShowDetailModal(false);
                    }}
                  >
                    <Text style={styles.modalActionButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    minHeight: 120,
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: '#f9fafb',
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  expandIcon: {
    fontSize: 16,
    color: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingRight: 8,
    minHeight: 70,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    color: '#111827',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: '#6b7280',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 'auto',
  },
  category: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    color: '#10b981',
    backgroundColor: '#10b98120',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
    maxWidth: '65%',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
    color: '#22c55e',
  },
  counterContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    minWidth: 60,
  },
  counterButton: {
    backgroundColor: '#22c55e',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
  },
  counterButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  counterButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  counterValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginVertical: 4,
  },
  limitWarning: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 14,
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 4,
  },
  // Estilos para el modal de detalle
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
    overflow: 'hidden',
  },
  modalImageContainer: {
    position: 'relative',
    height: 250,
  },
  modalImage: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  modalBody: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  modalCategory: {
    fontSize: 14,
    fontWeight: '500',
    color: '#10b981',
    backgroundColor: '#10b98120',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  modalPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#22c55e',
    marginBottom: 20,
  },
  modalDescriptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
    marginTop: 16,
  },
  modalDescription: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,
    color: '#6b7280',
    marginBottom: 8,
  },
  modalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  modalActionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    backgroundColor: '#22c55e',
  },
  removeButton: {
    backgroundColor: '#ef4444',
  },
  modalActionButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalQuantity: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginHorizontal: 20,
    minWidth: 40,
    textAlign: 'center',
  },
});

export default SaladItem;
