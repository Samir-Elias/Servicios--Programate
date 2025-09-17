import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types';

interface VerduleriaProductItemProps {
  product: Product;
  onPress?: (product: Product) => void;
  showAddButton?: boolean;
  maxQuantity?: number;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const VerduleriaProductItem: React.FC<VerduleriaProductItemProps> = ({ 
  product, 
  onPress, 
  showAddButton = true,
  maxQuantity = 20,
  quantity,
  onAdd,
  onRemove
}) => {
  const [note, setNote] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [tempQuantity, setTempQuantity] = useState(0.5);
  const [tempNote, setTempNote] = useState('');

  const isInCart = quantity > 0;

  const handleAddToCart = () => {
    if (showAddButton) {
      setTempQuantity(0.5);
      setTempNote(note);
      setShowModal(true);
    } else if (onPress) {
      onPress(product);
    }
  };

  const handleConfirmAdd = () => {
    if (tempQuantity > 0) {
      onAdd();
      setNote(tempNote);
      setShowModal(false);
      
      Alert.alert(
        'Producto agregado',
        `${product.name} agregado al carrito`,
        [{ text: 'OK' }]
      );
    }
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(0)}`;
  };

  const getImageSource = () => {
    if (product.images && product.images.length > 0) {
      return { uri: product.images[0] };
    }
    return { uri: 'https://via.placeholder.com/150/cccccc/ffffff?text=Producto' };
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => onPress && onPress(product)}
        activeOpacity={0.7}
      >
        {/* Imagen del producto */}
        <View style={styles.imageContainer}>
          <Image 
            source={getImageSource()}
            style={styles.productImage}
            resizeMode="cover"
          />
          {(product as any).isPromotion && (
            <View style={styles.promotionBadge}>
              <Text style={styles.promotionText}>PROMO</Text>
            </View>
          )}
        </View>

        {/* Información del producto */}
        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {product.name}
          </Text>
          
          {product.description && (
            <Text style={styles.productDescription} numberOfLines={2}>
              {product.description}
            </Text>
          )}

          <View style={styles.priceContainer}>
            {(product as any).oldPrice && (product as any).oldPrice > product.price && (
              <Text style={styles.oldPrice}>
                {formatPrice((product as any).oldPrice)}
              </Text>
            )}
            <Text style={styles.currentPrice}>
              {formatPrice(product.price)}/kg
            </Text>
          </View>

          {/* Stock disponible */}
          <Text style={styles.stockText}>
            Stock: {(product as any).stock || 'Disponible'}
          </Text>
        </View>

        {/* Botones de acción */}
        <View style={styles.actionContainer}>
          {isInCart ? (
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={onRemove}
              >
                <Ionicons name="remove" size={20} color="#fff" />
              </TouchableOpacity>
              
              <Text style={styles.quantityText}>
                {quantity} kg
              </Text>
              
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={onAdd}
              >
                <Ionicons name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddToCart}
            >
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Agregar</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>

      {/* Modal para agregar producto */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Agregar al carrito</Text>
            
            <View style={styles.productPreview}>
              <Image 
                source={getImageSource()}
                style={styles.previewImage}
                resizeMode="cover"
              />
              <View style={styles.previewInfo}>
                <Text style={styles.previewName}>{product.name}</Text>
                <Text style={styles.previewPrice}>
                  {formatPrice(product.price)}/kg
                </Text>
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Cantidad (kg)</Text>
              <View style={styles.quantityInputContainer}>
                <TouchableOpacity
                  style={styles.quantityInputButton}
                  onPress={() => setTempQuantity(Math.max(0.5, tempQuantity - 0.5))}
                >
                  <Ionicons name="remove" size={20} color="#333" />
                </TouchableOpacity>
                
                <TextInput
                  style={styles.quantityInput}
                  value={tempQuantity.toString()}
                  onChangeText={(text) => setTempQuantity(parseFloat(text) || 0)}
                  keyboardType="numeric"
                  selectTextOnFocus
                />
                
                <TouchableOpacity
                  style={styles.quantityInputButton}
                  onPress={() => setTempQuantity(tempQuantity + 0.5)}
                >
                  <Ionicons name="add" size={20} color="#333" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nota (opcional)</Text>
              <TextInput
                style={styles.noteInput}
                value={tempNote}
                onChangeText={setTempNote}
                placeholder="Ej: Verdes, maduros, etc."
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirmAdd}
              >
                <Text style={styles.confirmButtonText}>
                  Agregar ({formatPrice(product.price * tempQuantity)})
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
  },
  promotionBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ef4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  promotionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productInfo: {
    marginBottom: 12,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  oldPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  stockText: {
    fontSize: 12,
    color: '#666',
  },
  actionContainer: {
    marginTop: 12,
  },
  addButton: {
    backgroundColor: '#22c55e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#22c55e',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  quantityButton: {
    backgroundColor: '#16a34a',
    borderRadius: 6,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    minWidth: 60,
    textAlign: 'center',
  },
  // Estilos del modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  productPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  previewInfo: {
    flex: 1,
  },
  previewName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  previewPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  quantityInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  quantityInputButton: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
    backgroundColor: '#fff',
  },
  noteInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#22c55e',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default VerduleriaProductItem;
