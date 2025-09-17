import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Modal, TextInput, Alert } from 'react-native';
import { Card, Button, Chip, IconButton } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';
import { Product } from '../types';
import Counter from './Counter';

interface ProductItemProps {
  product: Product;
  onPress?: (product: Product) => void;
  showAddButton?: boolean;
  maxQuantity?: number;
}

const ProductItem: React.FC<ProductItemProps> = ({ 
  product, 
  onPress, 
  showAddButton = true,
  maxQuantity = 10 
}) => {
  const { addToCart, removeFromCart, getItemQuantity, updateQuantity } = useCart();
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  const currentQuantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    if (currentQuantity === 0) {
      addToCart(product, quantity, note);
      setNote('');
      setQuantity(1);
    } else {
      updateQuantity(product.id, currentQuantity + quantity);
    }
  };

  const handleRemoveFromCart = () => {
    if (currentQuantity > 1) {
      updateQuantity(product.id, currentQuantity - 1);
    } else {
      removeFromCart(product.id);
    }
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(product.id);
    } else {
      updateQuantity(product.id, newQuantity);
    }
  };

  const handleConfirmAdd = () => {
    if (quantity < 1) {
      Alert.alert('Error', 'La cantidad debe ser mayor a 0');
      return;
    }
    addToCart(product, quantity, note);
    setNote('');
    setQuantity(1);
    setShowNoteModal(false);
  };

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString('es-AR')}`;
  };

  const getImageSource = () => {
    if (product.images && product.images.length > 0) {
      return { uri: product.images[0] };
    }
    return { uri: 'https://via.placeholder.com/150/cccccc/ffffff?text=Producto' };
  };

  return (
    <Card style={styles.container} onPress={() => onPress?.(product)}>
      <View style={styles.content}>
        {/* Imagen del producto */}
        <View style={styles.imageContainer}>
          <Image 
            source={getImageSource()} 
            style={styles.image}
            resizeMode="cover"
          />
          {product.tags && product.tags.length > 0 && (
            <View style={styles.tagContainer}>
              <Chip 
                style={styles.tag} 
                textStyle={styles.tagText}
                compact
              >
                {product.tags[0]}
              </Chip>
            </View>
          )}
        </View>

        {/* Información del producto */}
        <View style={styles.infoContainer}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.description} numberOfLines={3}>
            {product.description}
          </Text>
          
          <View style={styles.footer}>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{formatPrice(product.price)}</Text>
              {product.stockQuantity && (
                <Text style={styles.stock}>
                  Stock: {product.stockQuantity}
                </Text>
              )}
            </View>
            
            <View style={styles.categoryContainer}>
              <Chip 
                style={[styles.category, { backgroundColor: getCategoryColor(product.category) }]}
                textStyle={styles.categoryText}
                compact
              >
                {product.category}
              </Chip>
            </View>
          </View>
        </View>

        {/* Controles del carrito */}
        {showAddButton && (
          <View style={styles.cartContainer}>
            {currentQuantity > 0 ? (
              <View style={styles.counterContainer}>
                <Counter
                  value={currentQuantity}
                  onIncrement={() => handleUpdateQuantity(currentQuantity + 1)}
                  onDecrement={() => handleUpdateQuantity(currentQuantity - 1)}
                  maxValue={maxQuantity}
                  minValue={0}
                />
              </View>
            ) : (
              <View style={styles.addButtonContainer}>
                <Button
                  mode="contained"
                  onPress={() => setShowNoteModal(true)}
                  style={styles.addButton}
                  labelStyle={styles.addButtonText}
                >
                  Agregar
                </Button>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Modal para agregar con nota */}
      <Modal
        visible={showNoteModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowNoteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Agregar al carrito</Text>
              <IconButton
                icon="close"
                onPress={() => setShowNoteModal(false)}
                style={styles.closeButton}
              />
            </View>

            <View style={styles.modalBody}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>

              <View style={styles.quantityContainer}>
                <Text style={styles.quantityLabel}>Cantidad:</Text>
                <Counter
                  value={quantity}
                  onIncrement={() => setQuantity(quantity + 1)}
                  onDecrement={() => setQuantity(Math.max(1, quantity - 1))}
                  maxValue={maxQuantity}
                  minValue={1}
                />
              </View>

              <View style={styles.noteContainer}>
                <Text style={styles.noteLabel}>Nota especial (opcional):</Text>
                <TextInput
                  style={styles.noteInput}
                  value={note}
                  onChangeText={setNote}
                  placeholder="Ej: Sin cebolla, bien maduro..."
                  multiline
                  numberOfLines={3}
                  maxLength={100}
                />
                <Text style={styles.noteCounter}>
                  {note.length}/100 caracteres
                </Text>
              </View>
            </View>

            <View style={styles.modalFooter}>
              <Button
                mode="outlined"
                onPress={() => setShowNoteModal(false)}
                style={styles.cancelButton}
              >
                Cancelar
              </Button>
              <Button
                mode="contained"
                onPress={handleConfirmAdd}
                style={styles.confirmButton}
              >
                Agregar al carrito
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </Card>
  );
};

const getCategoryColor = (category: string): string => {
  const colors: { [key: string]: string } = {
    'Verduras': '#4CAF50',
    'Frutas': '#FF9800',
    'Ensaladas': '#8BC34A',
    'Servicios': '#9C27B0',
    'Platos Principales': '#F44336',
    'Pizzas': '#FF5722',
    'Entradas': '#795548',
  };
  return colors[category] || '#2196F3';
};

const styles = StyleSheet.create({
  container: {
    margin: 8,
    elevation: 4,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  content: {
    flexDirection: 'row',
    padding: 12,
  },
  imageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  tagContainer: {
    position: 'absolute',
    top: 4,
    left: 4,
  },
  tag: {
    backgroundColor: '#FF5722',
  },
  tagText: {
    color: '#fff',
    fontSize: 10,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  stock: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  categoryContainer: {
    marginLeft: 8,
  },
  category: {
    backgroundColor: '#E3F2FD',
  },
  categoryText: {
    color: '#1976D2',
    fontSize: 10,
  },
  cartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  counterContainer: {
    alignItems: 'center',
  },
  addButtonContainer: {
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    margin: 0,
  },
  modalBody: {
    padding: 20,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 18,
    color: '#2E7D32',
    fontWeight: '600',
    marginBottom: 20,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quantityLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  noteContainer: {
    marginBottom: 20,
  },
  noteLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  noteCounter: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: 4,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
  },
  confirmButton: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: '#4CAF50',
  },
});

export default ProductItem;
