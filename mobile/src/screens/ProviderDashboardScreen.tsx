import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, FAB, List, Chip } from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { Business, Order } from '../types';

const ProviderDashboardScreen: React.FC = () => {
  const { user } = useAuth();
  const [business, setBusiness] = useState<Business | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data para el dashboard del proveedor
      setBusiness({
        id: 'business-1',
        name: 'Verdulería Marcio',
        description: 'Frutas y verduras frescas',
        businessType: 'verduleria',
        isVerified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        address: {
          street: 'Av. Corrientes 1234',
          city: 'Buenos Aires',
          state: 'CABA',
          zipCode: '1043',
          country: 'Argentina'
        },
        contactInfo: {
          phone: '+54 11 1234-5678',
          email: 'marcio@verduleria.com',
          whatsapp: '+54 11 1234-5678'
        }
      });

      // Mock orders
      setOrders([
        {
          id: 'order-1',
          businessId: 'business-1',
          customerId: 'customer-1',
          items: [
            {
              productId: '1',
              productName: 'Tomates',
              quantity: 2,
              price: 800,
              totalPrice: 1600
            }
          ],
          totalPrice: 1600,
          status: 'pending',
          paymentMethod: 'efectivo',
          notes: 'Tomates bien maduros',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      console.error('Error cargando dashboard:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos del dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleOrderStatusChange = (orderId: string, newStatus: string) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'preparing': return '#3b82f6';
      case 'ready': return '#10b981';
      case 'completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'preparing': return 'Preparando';
      case 'ready': return 'Listo';
      case 'completed': return 'Completado';
      default: return 'Desconocido';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header del Negocio */}
        <Card style={styles.businessCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.businessName}>
              🥬 {business?.name}
            </Text>
            <Text variant="bodyMedium" style={styles.businessDescription}>
              {business?.description}
            </Text>
            <View style={styles.businessInfo}>
              <Text variant="bodySmall">📞 {business?.contactInfo?.phone}</Text>
              <Text variant="bodySmall">📧 {business?.contactInfo?.email}</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Estadísticas Rápidas */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.statsTitle}>
              📊 Estadísticas de Hoy
            </Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {orders.length}
                </Text>
                <Text variant="bodySmall">Pedidos</Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  ${orders.reduce((sum, order) => sum + order.totalPrice, 0)}
                </Text>
                <Text variant="bodySmall">Ingresos</Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {orders.filter(o => o.status === 'pending').length}
                </Text>
                <Text variant="bodySmall">Pendientes</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Lista de Pedidos */}
        <Card style={styles.ordersCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.ordersTitle}>
              🛒 Pedidos Recientes
            </Text>
            {orders.length === 0 ? (
              <Text variant="bodyMedium" style={styles.emptyOrders}>
                No hay pedidos por el momento
              </Text>
            ) : (
              orders.map((order) => (
                <Card key={order.id} style={styles.orderCard}>
                  <Card.Content>
                    <View style={styles.orderHeader}>
                      <Text variant="titleSmall">Pedido #{order.id.slice(-6)}</Text>
                      <Chip
                        style={[styles.statusChip, { backgroundColor: getStatusColor(order.status) }]}
                        textStyle={styles.statusChipText}
                      >
                        {getStatusText(order.status)}
                      </Chip>
                    </View>
                    <Text variant="bodySmall" style={styles.orderTime}>
                      {new Date(order.createdAt).toLocaleString()}
                    </Text>
                    <Text variant="bodyMedium" style={styles.orderTotal}>
                      Total: ${order.totalPrice}
                    </Text>
                    {order.notes && (
                      <Text variant="bodySmall" style={styles.orderNotes}>
                        Nota: {order.notes}
                      </Text>
                    )}
                    <View style={styles.orderActions}>
                      {order.status === 'pending' && (
                        <Button
                          mode="contained"
                          onPress={() => handleOrderStatusChange(order.id, 'preparing')}
                          style={styles.actionButton}
                        >
                          Preparar
                        </Button>
                      )}
                      {order.status === 'preparing' && (
                        <Button
                          mode="contained"
                          onPress={() => handleOrderStatusChange(order.id, 'ready')}
                          style={styles.actionButton}
                        >
                          Marcar Listo
                        </Button>
                      )}
                      {order.status === 'ready' && (
                        <Button
                          mode="outlined"
                          onPress={() => handleOrderStatusChange(order.id, 'completed')}
                          style={styles.actionButton}
                        >
                          Completar
                        </Button>
                      )}
                    </View>
                  </Card.Content>
                </Card>
              ))
            )}
          </Card.Content>
        </Card>
      </ScrollView>

      {/* FAB para acciones rápidas */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {
          // Aquí podrías abrir un modal para agregar productos o ver estadísticas
          Alert.alert('Acción Rápida', 'Funcionalidad en desarrollo');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  businessCard: {
    marginBottom: 16,
    elevation: 2,
  },
  businessName: {
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 8,
  },
  businessDescription: {
    color: '#6b7280',
    marginBottom: 12,
  },
  businessInfo: {
    gap: 4,
  },
  statsCard: {
    marginBottom: 16,
    elevation: 2,
  },
  statsTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: 'bold',
    color: '#22c55e',
  },
  ordersCard: {
    marginBottom: 16,
    elevation: 2,
  },
  ordersTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  emptyOrders: {
    textAlign: 'center',
    color: '#6b7280',
    fontStyle: 'italic',
  },
  orderCard: {
    marginBottom: 12,
    elevation: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusChip: {
    borderRadius: 16,
  },
  statusChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  orderTime: {
    color: '#6b7280',
    marginBottom: 4,
  },
  orderTotal: {
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 8,
  },
  orderNotes: {
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#22c55e',
  },
});

export default ProviderDashboardScreen;