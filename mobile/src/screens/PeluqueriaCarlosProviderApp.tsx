import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Text, DataTable } from 'react-native-paper';
import { usePeluqueriaReservas } from '../contexts/PeluqueriaReservasContext';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';

const PeluqueriaCarlosProviderApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [services, setServices] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<'services' | 'reservas' | 'stats'>('services');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const { reservas, getReservasByDate, getReservasSummary } = usePeluqueriaReservas();

  useEffect(() => {
    loadProviderData();
  }, []);

  const loadProviderData = async () => {
    try {
      setLoading(true);

      // Datos del negocio para el proveedor
      const businessData: Business = {
        id: 'peluqueria-carlos-provider',
        name: 'Peluquería Carlos - Panel de Control',
        description: 'Gestiona tu peluquería',
        businessType: 'peluqueria',
        isVerified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        address: {
          street: 'Av. Santa Fe 5678',
          city: 'Buenos Aires',
          state: 'CABA',
          zipCode: '1060',
          country: 'Argentina'
        },
        contactInfo: {
          phone: '+54 11 9876-5432',
          email: 'carlos@peluqueria.com',
          whatsapp: '+54 11 9876-5432'
        }
      };
      setBusiness(businessData);

      // Servicios de la peluquería
      const peluqueriaServices: Product[] = [
        {
          id: 'corte-masculino',
          businessId: 'peluqueria-carlos-provider',
          moduleType: 'peluqueria',
          name: 'Corte Masculino',
          description: 'Corte de cabello clásico con lavado y secado incluido',
          price: 3500,
          category: 'Cortes',
          images: ['https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 20,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['corte', 'masculino', 'clásico'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'corte-femenino',
          businessId: 'peluqueria-carlos-provider',
          moduleType: 'peluqueria',
          name: 'Corte Femenino',
          description: 'Corte de cabello moderno con lavado, corte y secado',
          price: 4500,
          category: 'Cortes',
          images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 15,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['corte', 'femenino', 'moderno'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'tintura',
          businessId: 'peluqueria-carlos-provider',
          moduleType: 'peluqueria',
          name: 'Tintura',
          description: 'Tintura profesional con productos de calidad premium',
          price: 8000,
          category: 'Color',
          images: ['https://images.unsplash.com/photo-1562322140-8baacce1e4d2?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 10,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['tintura', 'color', 'profesional'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'peinado-evento',
          businessId: 'peluqueria-carlos-provider',
          moduleType: 'peluqueria',
          name: 'Peinado para Eventos',
          description: 'Peinado especial para bodas, cumpleaños y eventos importantes',
          price: 12000,
          category: 'Eventos',
          images: ['https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 8,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['eventos', 'especial', 'peinado'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ];
      setServices(peluqueriaServices);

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

  const handleReservaStatusChange = (reservaId: string, newStatus: string) => {
    // Aquí actualizarías el estado de la reserva en la base de datos
    Alert.alert('Estado Actualizado', `La reserva ha sido marcada como ${newStatus}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'confirmed': return '#10b981';
      case 'cancelled': return '#ef4444';
      case 'completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pendiente';
      case 'confirmed': return 'Confirmada';
      case 'cancelled': return 'Cancelada';
      case 'completed': return 'Completada';
      default: return 'Desconocido';
    }
  };

  const renderServicesTab = () => (
    <View style={styles.tabContent}>
      <Text variant="titleLarge" style={styles.tabTitle}>
        💇‍♀️ Gestión de Servicios
      </Text>
      <FlatList
        data={services}
        renderItem={({ item }) => (
          <Card style={styles.serviceCard}>
            <Card.Content>
              <View style={styles.serviceHeader}>
                <Text variant="titleMedium">{item.name}</Text>
                <Text variant="headlineSmall" style={styles.servicePrice}>
                  ${item.price}
                </Text>
              </View>
              <Text variant="bodyMedium" style={styles.serviceDescription}>
                {item.description}
              </Text>
              <View style={styles.serviceInfo}>
                <Text variant="bodySmall">Categoría: {item.category}</Text>
                <Text variant="bodySmall">Disponible: {item.isAvailable ? 'Sí' : 'No'}</Text>
              </View>
              <View style={styles.serviceActions}>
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
                    Alert.alert('Disponibilidad', `¿Quieres ${item.isAvailable ? 'desactivar' : 'activar'} ${item.name}?`, [
                      { text: 'Cancelar', style: 'cancel' },
                      { text: item.isAvailable ? 'Desactivar' : 'Activar', onPress: () => {
                        Alert.alert('Disponibilidad Actualizada', `${item.name} ha sido ${item.isAvailable ? 'desactivado' : 'activado'}`);
                      }}
                    ]);
                  }}
                  style={styles.actionButton}
                >
                  {item.isAvailable ? 'Desactivar' : 'Activar'}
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
            colors={['#8b5cf6']}
            tintColor="#8b5cf6"
          />
        }
      />
    </View>
  );

  const renderReservasTab = () => {
    const reservasDelDia = getReservasByDate(selectedDate);
    
    return (
      <View style={styles.tabContent}>
        <Text variant="titleLarge" style={styles.tabTitle}>
          📅 Gestión de Reservas
        </Text>
        
        {/* Selector de fecha */}
        <View style={styles.dateSelector}>
          <Text variant="bodyMedium" style={styles.dateLabel}>
            Fecha: {new Date(selectedDate).toLocaleDateString('es-ES')}
          </Text>
          <Button
            mode="outlined"
            onPress={() => {
              // Aquí podrías abrir un date picker
              Alert.alert('Seleccionar Fecha', 'Funcionalidad en desarrollo');
            }}
            style={styles.dateButton}
          >
            Cambiar Fecha
          </Button>
        </View>

        {reservasDelDia.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text variant="bodyMedium" style={styles.emptyText}>
                No hay reservas para esta fecha
              </Text>
            </Card.Content>
          </Card>
        ) : (
          reservasDelDia.map((reserva) => (
            <Card key={reserva.id} style={styles.reservaCard}>
              <Card.Content>
                <View style={styles.reservaHeader}>
                  <Text variant="titleSmall">{reserva.service.name}</Text>
                  <Chip
                    style={[styles.statusChip, { backgroundColor: getStatusColor(reserva.status) }]}
                    textStyle={styles.statusChipText}
                  >
                    {getStatusText(reserva.status)}
                  </Chip>
                </View>
                <Text variant="bodySmall" style={styles.reservaTime}>
                  Hora: {reserva.time} - Duración: {reserva.duration} min
                </Text>
                <Text variant="bodyMedium" style={styles.reservaPrice}>
                  Precio: ${reserva.service.price}
                </Text>
                {reserva.notes && (
                  <Text variant="bodySmall" style={styles.reservaNotes}>
                    Nota: {reserva.notes}
                  </Text>
                )}
                <View style={styles.reservaActions}>
                  {reserva.status === 'pending' && (
                    <Button
                      mode="contained"
                      onPress={() => handleReservaStatusChange(reserva.id, 'confirmed')}
                      style={styles.actionButton}
                    >
                      Confirmar
                    </Button>
                  )}
                  {reserva.status === 'confirmed' && (
                    <Button
                      mode="contained"
                      onPress={() => handleReservaStatusChange(reserva.id, 'completed')}
                      style={styles.actionButton}
                    >
                      Completar
                    </Button>
                  )}
                  <Button
                    mode="outlined"
                    onPress={() => handleReservaStatusChange(reserva.id, 'cancelled')}
                    style={[styles.actionButton, styles.cancelButton]}
                  >
                    Cancelar
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))
        )}
      </View>
    );
  };

  const renderStatsTab = () => {
    const stats = getReservasSummary();
    
    return (
      <View style={styles.tabContent}>
        <Text variant="titleLarge" style={styles.tabTitle}>
          📊 Estadísticas
        </Text>
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {stats.totalReservas}
              </Text>
              <Text variant="bodyMedium">Reservas Totales</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {stats.confirmedReservas}
              </Text>
              <Text variant="bodyMedium">Confirmadas</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {stats.pendingReservas}
              </Text>
              <Text variant="bodyMedium">Pendientes</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.statNumber}>
                {services.length}
              </Text>
              <Text variant="bodyMedium">Servicios</Text>
            </Card.Content>
          </Card>
        </View>
      </View>
    );
  };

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
          <Text style={styles.businessName}>💇‍♀️ Panel de Control - Carlos</Text>
          <Text style={styles.businessSubtitle}>Gestiona tu peluquería</Text>
        </View>
      </View>

      {/* Tabs de navegación */}
      <View style={styles.tabsContainer}>
        <Button
          mode={selectedTab === 'services' ? 'contained' : 'outlined'}
          onPress={() => setSelectedTab('services')}
          style={styles.tabButton}
        >
          Servicios
        </Button>
        <Button
          mode={selectedTab === 'reservas' ? 'contained' : 'outlined'}
          onPress={() => setSelectedTab('reservas')}
          style={styles.tabButton}
        >
          Reservas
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
      {selectedTab === 'services' && renderServicesTab()}
      {selectedTab === 'reservas' && renderReservasTab()}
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
    backgroundColor: '#8b5cf6',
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
    color: '#8b5cf6',
  },
  serviceCard: {
    marginBottom: 16,
    elevation: 2,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  servicePrice: {
    color: '#8b5cf6',
    fontWeight: 'bold',
  },
  serviceDescription: {
    color: '#6b7280',
    marginBottom: 8,
  },
  serviceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  serviceActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  dateSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
  },
  dateLabel: {
    fontWeight: 'bold',
  },
  dateButton: {
    borderRadius: 8,
  },
  emptyCard: {
    marginTop: 40,
    elevation: 2,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    fontStyle: 'italic',
  },
  reservaCard: {
    marginBottom: 16,
    elevation: 2,
  },
  reservaHeader: {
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
  reservaTime: {
    color: '#6b7280',
    marginBottom: 4,
  },
  reservaPrice: {
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginBottom: 8,
  },
  reservaNotes: {
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  reservaActions: {
    flexDirection: 'row',
    gap: 8,
  },
  cancelButton: {
    borderColor: '#ef4444',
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
    color: '#8b5cf6',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#8b5cf6',
  },
});

export default PeluqueriaCarlosProviderApp;
