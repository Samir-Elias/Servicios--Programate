import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, FAB, List, Chip, DataTable } from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { Business, User } from '../types';

const AdminDashboardScreen: React.FC = () => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      
      // Mock data para el dashboard de administrador
      setBusinesses([
        {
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
        },
        {
          id: 'business-2',
          name: 'Peluquería Carlos',
          description: 'Cortes y peinados profesionales',
          businessType: 'peluqueria',
          isVerified: false,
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
        }
      ]);

      setUsers([
        {
          id: 'user-1',
          email: 'marcio@verduleria.com',
          firstName: 'Marcio',
          lastName: 'García',
          role: 'PROVIDER',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'user-2',
          email: 'carlos@peluqueria.com',
          firstName: 'Carlos',
          lastName: 'López',
          role: 'PROVIDER',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ]);
    } catch (error) {
      console.error('Error cargando datos de admin:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos del dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyBusiness = (businessId: string) => {
    setBusinesses(prevBusinesses =>
      prevBusinesses.map(business =>
        business.id === businessId 
          ? { ...business, isVerified: !business.isVerified }
          : business
      )
    );
  };

  const handleToggleBusinessStatus = (businessId: string) => {
    setBusinesses(prevBusinesses =>
      prevBusinesses.map(business =>
        business.id === businessId 
          ? { ...business, isActive: !business.isActive }
          : business
      )
    );
  };

  const getBusinessTypeEmoji = (type: string) => {
    switch (type) {
      case 'verduleria': return '🥬';
      case 'peluqueria': return '💇‍♀️';
      case 'ensaladas': return '🥗';
      case 'restaurante': return '🍽️';
      default: return '🏪';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando dashboard de administración...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header de Administración */}
        <Card style={styles.headerCard}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.headerTitle}>
              ⚙️ Panel de Administración
            </Text>
            <Text variant="bodyMedium" style={styles.headerSubtitle}>
              Gestiona negocios, usuarios y configuraciones
            </Text>
          </Card.Content>
        </Card>

        {/* Estadísticas Generales */}
        <Card style={styles.statsCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.statsTitle}>
              📊 Estadísticas Generales
            </Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {businesses.length}
                </Text>
                <Text variant="bodySmall">Negocios</Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {businesses.filter(b => b.isVerified).length}
                </Text>
                <Text variant="bodySmall">Verificados</Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {users.length}
                </Text>
                <Text variant="bodySmall">Usuarios</Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="headlineSmall" style={styles.statNumber}>
                  {businesses.filter(b => b.isActive).length}
                </Text>
                <Text variant="bodySmall">Activos</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Lista de Negocios */}
        <Card style={styles.businessesCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              🏪 Gestión de Negocios
            </Text>
            {businesses.map((business) => (
              <Card key={business.id} style={styles.businessCard}>
                <Card.Content>
                  <View style={styles.businessHeader}>
                    <View style={styles.businessInfo}>
                      <Text variant="titleSmall">
                        {getBusinessTypeEmoji(business.businessType)} {business.name}
                      </Text>
                      <Text variant="bodySmall" style={styles.businessDescription}>
                        {business.description}
                      </Text>
                      <Text variant="bodySmall" style={styles.businessContact}>
                        📧 {business.contactInfo?.email}
                      </Text>
                    </View>
                    <View style={styles.businessStatus}>
                      <Chip
                        style={[
                          styles.statusChip,
                          { backgroundColor: business.isVerified ? '#10b981' : '#f59e0b' }
                        ]}
                        textStyle={styles.statusChipText}
                      >
                        {business.isVerified ? 'Verificado' : 'Pendiente'}
                      </Chip>
                      <Chip
                        style={[
                          styles.statusChip,
                          { backgroundColor: business.isActive ? '#10b981' : '#ef4444' }
                        ]}
                        textStyle={styles.statusChipText}
                      >
                        {business.isActive ? 'Activo' : 'Inactivo'}
                      </Chip>
                    </View>
                  </View>
                  <View style={styles.businessActions}>
                    <Button
                      mode="outlined"
                      onPress={() => handleVerifyBusiness(business.id)}
                      style={styles.actionButton}
                    >
                      {business.isVerified ? 'Desverificar' : 'Verificar'}
                    </Button>
                    <Button
                      mode="outlined"
                      onPress={() => handleToggleBusinessStatus(business.id)}
                      style={styles.actionButton}
                    >
                      {business.isActive ? 'Desactivar' : 'Activar'}
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </Card.Content>
        </Card>

        {/* Lista de Usuarios */}
        <Card style={styles.usersCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              👥 Gestión de Usuarios
            </Text>
            {users.map((user) => (
              <Card key={user.id} style={styles.userCard}>
                <Card.Content>
                  <View style={styles.userInfo}>
                    <Text variant="titleSmall">
                      {user.firstName} {user.lastName}
                    </Text>
                    <Text variant="bodySmall" style={styles.userEmail}>
                      📧 {user.email}
                    </Text>
                    <Chip
                      style={[
                        styles.roleChip,
                        { backgroundColor: user.role === 'ADMIN' ? '#8b5cf6' : '#3b82f6' }
                      ]}
                      textStyle={styles.roleChipText}
                    >
                      {user.role}
                    </Chip>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </Card.Content>
        </Card>
      </ScrollView>

      {/* FAB para acciones rápidas */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {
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
  headerCard: {
    marginBottom: 16,
    elevation: 2,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#8b5cf6',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#6b7280',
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
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    marginBottom: 16,
    minWidth: '45%',
  },
  statNumber: {
    fontWeight: 'bold',
    color: '#8b5cf6',
  },
  businessesCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  businessCard: {
    marginBottom: 12,
    elevation: 1,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  businessInfo: {
    flex: 1,
  },
  businessDescription: {
    color: '#6b7280',
    marginVertical: 4,
  },
  businessContact: {
    color: '#6b7280',
  },
  businessStatus: {
    alignItems: 'flex-end',
    gap: 4,
  },
  statusChip: {
    borderRadius: 16,
  },
  statusChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  businessActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  usersCard: {
    marginBottom: 16,
    elevation: 2,
  },
  userCard: {
    marginBottom: 12,
    elevation: 1,
  },
  userInfo: {
    gap: 4,
  },
  userEmail: {
    color: '#6b7280',
  },
  roleChip: {
    alignSelf: 'flex-start',
    borderRadius: 16,
    marginTop: 8,
  },
  roleChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#8b5cf6',
  },
});

export default AdminDashboardScreen;
