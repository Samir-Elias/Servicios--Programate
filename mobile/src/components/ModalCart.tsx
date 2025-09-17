import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from 'react-native-paper';

interface ExpandableCartItemProps {
  item: any;
  onRemove: (item: any) => void;
}

const ExpandableCartItem: React.FC<ExpandableCartItemProps> = ({ item, onRemove }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [animation] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isExpanded]);

  const handleRemove = () => {
    Alert.alert(
      'Eliminar producto',
      '¿Estás seguro de que quieres eliminar este producto del carrito?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => onRemove(item) }
      ]
    );
  };

  // Determinar el nombre a mostrar
  let displayName = item.name;
  if (item.selectedFlavor) {
    const flavorName = item.selectedFlavor.name;
    const size = item.size || '';
    displayName = `${flavorName} ${size}`;
  }

  const formatPrice = (price: number | undefined) => {
    if (!price || isNaN(price)) return '$0';
    return `$${price.toFixed(0)}`;
  };

  return (
    <View style={styles.expandableItem}>
      <TouchableOpacity
        style={styles.itemHeader}
        onPress={() => setIsExpanded(!isExpanded)}
        activeOpacity={0.7}
      >
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{displayName}</Text>
          <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
        </View>
        <View style={styles.itemQuantity}>
          <Text style={styles.quantityText}>x{item.quantity || 0}</Text>
          <Text style={styles.itemTotal}>{formatPrice((item.price || 0) * (item.quantity || 0))}</Text>
        </View>
        <Text style={styles.expandIcon}>{isExpanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.itemDetails,
          {
            height: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 60],
            }),
            opacity: animation,
          },
        ]}
      >
        <View style={styles.detailsContent}>
          <Text style={styles.detailText}>Precio unitario: {formatPrice(item.price)}</Text>
          <Text style={styles.detailText}>Total: {formatPrice(item.price * item.quantity)}</Text>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemove}
          >
            <Text style={styles.removeButtonText}>🗑️ Eliminar</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

interface ModalCartProps {
  onSendOrder: (orderData: any) => void;
  visible?: boolean;
  onClose: () => void;
  isOpen?: boolean;
}

const ModalCart: React.FC<ModalCartProps> = ({ onSendOrder, visible = false, onClose, isOpen = false }) => {
  const { getItems, getTotalPrice, clearCart, removeFromCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  const [isVisible, setIsVisible] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const items = getItems();
  const totalItems = Object.values(items).reduce((sum: number, item: any) => sum + item.quantity, 0);
  const totalPrice = getTotalPrice();
  
  // Abrir modal cuando isOpen cambie
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleOpen = () => {
    setIsVisible(true);
  };

  const handleClose = () => {
    onClose();
    setNote('');
    setPaymentMethod('efectivo');
  };

  const handleSendOrder = () => {
    if (totalItems === 0) {
      Alert.alert('Carrito vacío', 'Agrega productos antes de enviar el pedido');
      return;
    }

    // Verificar autenticación antes de enviar
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    const orderData = {
      items: Object.values(items).filter((item: any) => item.quantity > 0),
      note: note.trim(),
      paymentMethod,
      totalPrice,
      totalItems,
      timestamp: new Date().toISOString(),
      user: user, // Incluir datos del usuario
    };

    if (paymentMethod === 'transferencia') {
      // Mostrar información bancaria en un alert por ahora
      Alert.alert(
        'Información Bancaria',
        `Para completar tu pedido, realiza una transferencia a:\n\n🏦 Banco: Santander\n👤 Titular: Lima Limón\n📋 CBU: 1234567890123456789012\n🏷️ Alias: LIMA.LIMON.VERDURAS\n\n💰 Monto: $${orderData.totalPrice}\n\n¿Has completado la transferencia?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sí, completé la transferencia',
            onPress: () => {
              onSendOrder(orderData);
              clearCart();
              handleClose();
              Alert.alert('¡Pedido Enviado!', 'Tu pedido ha sido enviado a la verdulería. Te contactaremos cuando esté listo.');
            },
          },
        ]
      );
    } else {
      // Pago en efectivo
      Alert.alert(
        'Confirmar pedido',
        '¿Estás seguro de que quieres enviar este pedido?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Enviar',
            onPress: () => {
              onSendOrder(orderData);
              clearCart();
              handleClose();
              Alert.alert('¡Pedido Enviado!', 'Tu pedido ha sido enviado a la verdulería. Te contactaremos cuando esté listo.');
            },
          },
        ]
      );
    }
  };

  const handleRemoveItem = (item: any) => {
    const itemId = item.cartId || item.id;
    removeFromCart(itemId);
  };

  const formatPrice = (price: number | undefined) => {
    if (!price || isNaN(price)) return '$0';
    return `$${price.toFixed(0)}`;
  };

  return (
    <>
      <Modal
        visible={isVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🛒 Carrito de Compras 🛒</Text>
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.itemsContainer} contentContainerStyle={styles.scrollContent}>
              {totalItems === 0 ? (
                <View style={styles.emptyCart}>
                  <Text style={styles.emptyCartText}>🛒 Tu carrito está vacío 🛒</Text>
                  <Text style={styles.emptyCartSubtext}>
                    🛍️ Agrega productos para continuar 🛍️
                  </Text>
                </View>
              ) : (
                <>
                  {Object.values(items)
                    .filter((item: any) => item.quantity > 0)
                    .map((item: any, index: number) => (
                      <ExpandableCartItem
                        key={item.cartId || item.id || `item-${index}`}
                        item={item}
                        onRemove={handleRemoveItem}
                      />
                    ))}
                  
                  <View style={styles.paymentContainer}>
                    <Text style={styles.paymentLabel}>💳 Método de pago:</Text>
                    <View style={styles.paymentOptions}>
                      <TouchableOpacity
                        style={[
                          styles.paymentOption,
                          paymentMethod === 'efectivo' && styles.paymentOptionSelected
                        ]}
                        onPress={() => setPaymentMethod('efectivo')}
                      >
                        <Text style={[
                          styles.paymentOptionText,
                          paymentMethod === 'efectivo' && styles.paymentOptionTextSelected
                        ]}>
                          💵 Efectivo
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.paymentOption,
                          paymentMethod === 'transferencia' && styles.paymentOptionSelected
                        ]}
                        onPress={() => setPaymentMethod('transferencia')}
                      >
                        <Text style={[
                          styles.paymentOptionText,
                          paymentMethod === 'transferencia' && styles.paymentOptionTextSelected
                        ]}>
                          📱 Transferencia
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.noteContainer}>
                    <Text style={styles.noteLabel}>📝 Nota adicional (opcional):</Text>
                    <TextInput
                      style={styles.noteInput}
                      value={note}
                      onChangeText={setNote}
                      placeholder="Agrega una nota para tu pedido..."
                      multiline
                      numberOfLines={3}
                      maxLength={100}
                    />
                    <Text style={styles.noteCounter}>
                      {note.length}/100 caracteres
                    </Text>
                  </View>
                </>
              )}
            </ScrollView>

            {totalItems > 0 && (
              <>
                <View style={styles.totalContainer}>
                  <Text style={styles.totalLabel}>💰 Total:</Text>
                  <Text style={styles.totalPrice}>{formatPrice(totalPrice)}</Text>
                </View>
                <View style={styles.modalFooter}>
                  <Button
                    mode="contained"
                    onPress={handleSendOrder}
                    style={styles.sendButton}
                    labelStyle={styles.sendButtonText}
                  >
                    📤 Enviar Pedido
                  </Button>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Modal de Autenticación */}
      <Modal
        visible={showAuthModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAuthModal(false)}
      >
        <View style={styles.authModalOverlay}>
          <View style={styles.authModalContent}>
            <View style={styles.authModalHeader}>
              <Text style={styles.authModalTitle}>🔐 Iniciar Sesión</Text>
              <TouchableOpacity
                onPress={() => setShowAuthModal(false)}
                style={styles.authCloseButton}
              >
                <Text style={styles.authCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.authModalBody}>
              <Text style={styles.authModalText}>
                Para enviar tu pedido necesitas iniciar sesión con tu cuenta de Google.
              </Text>
              
              <View style={styles.authModalButtons}>
                <Button
                  mode="outlined"
                  onPress={() => setShowAuthModal(false)}
                  style={styles.authButton}
                >
                  🚪 Cerrar
                </Button>
                <Button
                  mode="contained"
                  onPress={() => {
                    setShowAuthModal(false);
                    // Navegar a la pantalla de autenticación
                    // Esto se puede implementar con navigation.navigate('Auth')
                  }}
                  style={styles.authButton}
                >
                  🔑 Iniciar Sesión
                </Button>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '85%',
    minHeight: '70%',
    flex: 1,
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
    fontSize: 24,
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
  itemsContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 8,
  },
  emptyCartSubtext: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#6b7280',
  },
  itemQuantity: {
    alignItems: 'flex-end',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#22c55e',
    marginBottom: 4,
  },
  itemTotal: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  paymentContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  paymentLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  paymentOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  paymentOption: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  paymentOptionSelected: {
    borderColor: '#22c55e',
    backgroundColor: '#22c55e10',
  },
  paymentOptionText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  paymentOptionTextSelected: {
    color: '#22c55e',
    fontWeight: '600',
  },
  noteContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  noteLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  noteInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  noteCounter: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'right',
    marginTop: 4,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderTopWidth: 2,
    borderTopColor: '#22c55e30',
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  totalPrice: {
    fontSize: 24,
    color: '#22c55e',
    fontWeight: 'bold',
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 20,
    backgroundColor: '#fff',
  },
  sendButton: {
    backgroundColor: '#22c55e',
  },
  sendButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Estilos para items expandibles
  expandableItem: {
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    justifyContent: 'space-between',
  },
  expandIcon: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 8,
  },
  itemDetails: {
    overflow: 'hidden',
    backgroundColor: '#f9fafb',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  detailsContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 12,
    color: '#6b7280',
  },
  removeButton: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  // Estilos para el modal de autenticación
  authModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  authModalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '90%',
    maxWidth: 400,
    padding: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  authModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  authModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  authCloseButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  authCloseButtonText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: 'bold',
  },
  authModalBody: {
    padding: 20,
  },
  authModalText: {
    fontSize: 16,
    color: '#111827',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  authModalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  authButton: {
    flex: 1,
  },
});

export default ModalCart;
