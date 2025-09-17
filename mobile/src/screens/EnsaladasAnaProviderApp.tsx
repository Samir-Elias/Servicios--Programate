import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Text, DataTable } from 'react-native-paper';
import { useEnsaladasCart } from '../contexts/EnsaladasCartContext';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business, Order } from '../types';
import { productService } from '../services/productService';

const EnsaladasAnaProviderApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<'products' | 'orders' | 'stats'>('products');

  const { getTotalItems, getCartSummary } = useEnsaladasCart();

  useEffect(() => {
    loadProviderData();
  }, []);

  const loadProviderData = async () => {
    try {
      setLoading(true);

      // Datos del negocio para el proveedor
      const businessData: Business = {
        id: 'ensaladas-ana-provider',
        name: 'Ensaladas Ana - Panel de Control',
        description: 'Gestiona tu negocio de ensaladas',
        businessType: 'ensaladas',
        isVerified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        address: {
          street: 'Av. Córdoba 9876',
          city: 'Buenos Aires',
          state: 'CABA',
          zipCode: '1054',
          country: 'Argentina'
        },
        contactInfo: {
          phone: '+54 11 5555-1234',
          email: 'ana@ensaladas.com',
          whatsapp: '+54 11 5555-1234'
        }
      };
      setBusiness(businessData);

      // Productos del negocio de ensaladas
      const ensaladaProducts: Product[] = [
        {
          id: 'cesar',
          businessId: 'ensaladas-ana-provider',
          moduleType: 'ensaladas',
          name: 'Ensalada César',
          description: 'Lechuga romana, crutones, parmesano y aderezo César clásico',
          detailedDescription: 'Una ensalada clásica y elegante con lechuga romana fresca, crutones dorados, queso parmesano rallado y nuestro aderezo César casero.',
          price: 1200,
          category: 'Clásicas',
          images: ['https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 15,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['clásica', 'pollo', 'queso'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'mediterranea',
          businessId: 'ensaladas-ana-provider',
          moduleType: 'ensaladas',
          name: 'Ensalada Mediterránea',
          description: 'Lechuga, tomate, pepino, aceitunas, queso feta y aderezo de limón',
          detailedDescription: 'Una explosión de sabores mediterráneos con lechuga fresca, tomates cherry, pepino crujiente, aceitunas kalamata, queso feta auténtico.',
          price: 1300,
          category: 'Mediterráneas',
          images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 12,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['mediterránea', 'fresca', 'queso feta'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'quinoa',
          businessId: 'ensaladas-ana-provider',
          moduleType: 'ensaladas',
          name: 'Ensalada de Quinoa',
          description: 'Quinoa, vegetales frescos, aguacate y aderezo de limón',
          detailedDescription: 'Una opción nutritiva y deliciosa con quinoa cocida, una mezcla vibrante de vegetales frescos como pimientos, cebolla morada y pepino.',
          price: 2800,
          category: 'Superfoods',
          images: ['https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 10,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['saludable', 'quinoa', 'superfood'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ];
      setProducts(ensaladaProducts);

      // Mock orders para el proveedor
      const mockOrders: Order[] = [
        {
          id: 'order-1',
          businessId: 'ensaladas-ana-provider',
          customerId: 'customer-1',
          items: [
            {
              productId: 'cesar',
              productName: 'Ensalada César',
              quantity: 2,
              price: 1200,
              totalPrice: 2400
            },
            {
              productId: 'mediterranea',
              productName: 'Ensalada Mediterránea',
              quantity: 1,
              price: 1300,
              totalPrice: 1300
            }
          ],
          totalPrice: 3700,
          status: 'pending',
          paymentMethod: 'efectivo',
          notes: 'Sin cebolla en la mediterránea',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'order-2',
          businessId: 'ensaladas-ana-provider',
          customerId: 'customer-2',
          items: [
            {
              productId: 'quinoa',
              productName: 'Ensalada de Quinoa',
              quantity: 1,
              price: 2800,
              totalPrice: 2800
            }
          ],
          totalPrice: 2800,
          status: 'preparing',
          paymentMethod: 'transferencia',
          notes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
      setOrders(mockOrders);

    } catch (error) {
      console.error('Error cargando datos del proveedor:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadProviderData();
    setRefreshing(false);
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

  const renderProductsTab = () => (
    <View style={styles.tabContent}>
      <Text variant="titleLarge" style={styles.tabTitle}>
        🥗 Gestión de Ensaladas
      </Text>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <Card style={styles.productCard}>
            <Card.Content>
              <View style={styles.productHeader}>
                <Text variant="titleMedium">{item.name}</Text>
                <Text variant="headlineSmall" style={styles.productPrice}>
                  ${item.price}
                </Text>
              </View>
              <Text variant="bodyMedium" style={styles.productDescription}>
                {item.description}
              </Text>
              <Text variant="bodySmall" style={styles.productDetailedDescription}>
                {item.detailedDescription}
              </Text>
              <View style={styles.productInfo}>
                <Text variant="bodySmall">Stock: {item.stockQuantity}</Text>
                <Text variant="bodySmall">Categoría: {item.category}</Text>
              </View>
              <View style={styles.productTags}>
                {item.tags?.map((tag, index) => (
                  <Chip key={index} style={styles.tagChip} textStyle={styles.tagText}>
                    {tag}
                  </Chip>
                ))}
              </View>
              <View style={styles.productActions}>
                <Button
                  mode="outlined"
                  onPress={() => {
                    const newPrice = prompt(`Nuevo precio para ${item.name}:`, item.price.toString());
                    if (newPrice && !isNaN(Number(newPrice))) {
                      Alert.alert('Precio Actualizado', `El precio de ${item.name} ha sido actualizado a $${newPrice}`);
                    }
                  }}
                  style={styles.actionButton}
                >
                  Editar Precio
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => {
                    const newStock = prompt(`Nuevo stock para ${item.name}:`, item.stockQuantity.toString());
                    if (newStock && !isNaN(Number(newStock))) {
                      Alert.alert('Stock Actualizado', `El stock de ${item.name} ha sido actualizado a ${newStock}`);
                    }
                  }}
                  style={styles.actionButton}
                >
                  Actualizar Stock
                </Button>
              </View>
            </Card.Content>
          </Card>
        )}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#10b981']}
            tintColor="#10b981"
          />
        }
      />
    </View>
  );

  const renderOrdersTab = () => (
    <View style={styles.tabContent}>
      <Text variant="titleLarge" style={styles.tabTitle}>
        📦 Gestión de Pedidos
      </Text>
      {orders.map((order) => (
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
            <Text variant="bodySmall" style={styles.paymentMethod}>
              Pago: {order.paymentMethod === 'efectivo' ? 'Efectivo' : 'Transferencia'}
            </Text>
            {order.notes && (
              <Text variant="bodySmall" style={styles.orderNotes}>
                Nota: {order.notes}
              </Text>
            )}
            <View style={styles.orderItems}>
              {order.items.map((item, index) => (
                <Text key={index} variant="bodySmall" style={styles.orderItem}>
                  • {item.productName} x{item.quantity} - ${item.totalPrice}
                </Text>
              ))}
            </View>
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
      ))}
    </View>
  );

  const renderStatsTab = () => (
    <View style={styles.tabContent}>
      <Text variant="titleLarge" style={styles.tabTitle}>
        📊 Estadísticas
      </Text>
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.statNumber}>
              {orders.length}
            </Text>
            <Text variant="bodyMedium">Pedidos Hoy</Text>
          </Card.Content>
        </Card>
        <Card style={styles.statCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.statNumber}>
              ${orders.reduce((sum, order) => sum + order.totalPrice, 0)}
            </Text>
            <Text variant="bodyMedium">Ingresos Hoy</Text>
          </Card.Content>
        </Card>
        <Card style={styles.statCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.statNumber}>
              {orders.filter(o => o.status === 'pending').length}
            </Text>
            <Text variant="bodyMedium">Pendientes</Text>
          </Card.Content>
        </Card>
        <Card style={styles.statCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.statNumber}>
              {products.length}
            </Text>
            <Text variant="bodyMedium">Ensaladas</Text>
          </Card.Content>
        </Card>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando panel de control...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando el panel de control</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header del Proveedor */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>🥗 Panel de Control - Ana</Text>
          <Text style={styles.businessSubtitle}>Gestiona tu negocio de ensaladas</Text>
        </View>
      </View>

      {/* Tabs de navegación */}
      <View style={styles.tabsContainer}>
        <Button
          mode={selectedTab === 'products' ? 'contained' : 'outlined'}
          onPress={() => setSelectedTab('products')}
          style={styles.tabButton}
        >
          Ensaladas
        </Button>
        <Button
          mode={selectedTab === 'orders' ? 'contained' : 'outlined'}
          onPress={() => setSelectedTab('orders')}
          style={styles.tabButton}
        >
          Pedidos
        </Button>
        <Button
          mode={selectedTab === 'stats' ? 'contained' : 'outlined'}
          onPress={() => setSelectedTab('stats')}
          style={styles.tabButton}
        >
          Estadísticas
        </Button>
      </View>

      {/* Contenido de las tabs */}
      {selectedTab === 'products' && renderProductsTab()}
      {selectedTab === 'orders' && renderOrdersTab()}
      {selectedTab === 'stats' && renderStatsTab()}

      {/* FAB para acciones rápidas */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {
          Alert.alert('Acción Rápida', 'Funcionalidad en desarrollo');
        }}
      />

      {/* Badge flotante para cambiar de negocio */}
      <FloatingNavigationBadge />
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
    backgroundColor: '#f5f5f5',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  businessHeader: {
    backgroundColor: '#10b981',
    padding: 20,
    paddingTop: 40,
  },
  businessInfo: {
    alignItems: 'center',
  },
  businessName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  businessSubtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.9,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  tabContent: {
    flex: 1,
    padding: 16,
  },
  tabTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#10b981',
  },
  productCard: {
    marginBottom: 16,
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productPrice: {
    color: '#10b981',
    fontWeight: 'bold',
  },
  productDescription: {
    color: '#6b7280',
    marginBottom: 8,
  },
  productDetailedDescription: {
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  productTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  tagChip: {
    backgroundColor: '#d1fae5',
  },
  tagText: {
    color: '#065f46',
    fontSize: 12,
  },
  productActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  orderCard: {
    marginBottom: 16,
    elevation: 2,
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
    color: '#10b981',
    marginBottom: 4,
  },
  paymentMethod: {
    color: '#6b7280',
    marginBottom: 8,
  },
  orderNotes: {
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  orderItems: {
    marginBottom: 12,
  },
  orderItem: {
    color: '#374151',
    marginBottom: 2,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    marginBottom: 16,
    elevation: 2,
  },
  statNumber: {
    fontWeight: 'bold',
    color: '#10b981',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#10b981',
  },
});

export default EnsaladasAnaProviderApp;
