import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';
import ModalCart from '../components/ModalCart';

const CartScreen: React.FC = () => {
  const { getTotalItems, getCartSummary } = useCart();
  const [showCartModal, setShowCartModal] = useState(false);
  
  const totalItems = getTotalItems();
  const cartSummary = getCartSummary();

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Mi Carrito
      </Text>
      
      {totalItems > 0 ? (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.summaryTitle}>
              Resumen del Carrito
            </Text>
            <Text style={styles.summaryText}>
              {totalItems} productos
            </Text>
            <Text style={styles.summaryText}>
              Total: ${cartSummary.totalPrice.toFixed(0)}
            </Text>
            <Button
              mode="contained"
              onPress={() => setShowCartModal(true)}
              style={styles.viewCartButton}
            >
              Ver Carrito Completo
            </Button>
          </Card.Content>
        </Card>
      ) : (
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.emptyText}>
              Tu carrito está vacío
            </Text>
            <Text style={styles.emptySubtext}>
              Agrega productos para continuar
            </Text>
          </Card.Content>
        </Card>
      )}

      <ModalCart
        visible={showCartModal}
        onClose={() => setShowCartModal(false)}
        isOpen={showCartModal}
        onSendOrder={(orderData) => {
          console.log('Pedido enviado:', orderData);
          setShowCartModal(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    elevation: 4,
    marginBottom: 20,
  },
  summaryTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#22c55e',
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  viewCartButton: {
    marginTop: 15,
    backgroundColor: '#22c55e',
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#999',
  },
});

export default CartScreen;
