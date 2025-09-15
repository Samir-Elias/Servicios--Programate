import React, { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  RefreshControl
} from 'react-native';
import { 
  Text, 
  Card, 
  Button, 
  Searchbar,
  Chip,
  FAB
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { businessService } from '../services/businessService';
import { Business } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { user } = useAuth();
  const { getTotalItems } = useCart();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      const data = await businessService.getVerifiedBusinesses();
      setBusinesses(data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBusinesses();
    setRefreshing(false);
  };

  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const modules = [
    { id: 'verduleria', name: 'Verdulería', icon: '🥬', color: '#22c55e' },
    { id: 'peluqueria', name: 'Peluquería', icon: '💇‍♀️', color: '#8b5cf6' },
    { id: 'restaurante', name: 'Restaurante', icon: '🍽️', color: '#f59e0b' },
    { id: 'reservas', name: 'Reservas', icon: '📅', color: '#3b82f6' },
  ];

  const totalItems = getTotalItems();

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            ¡Hola{user ? `, ${user.firstName}` : ''}! 👋
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Bienvenido a prograMate
          </Text>
        </View>

        {/* Search */}
        <Searchbar
          placeholder="Buscar negocios..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Acciones Rápidas
          </Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => navigation.navigate('QRScanner')}
            >
              <Text style={styles.quickActionIcon}>📱</Text>
              <Text style={styles.quickActionText}>Escanear QR</Text>
            </TouchableOpacity>
            {user && (
              <TouchableOpacity
                style={styles.quickAction}
                onPress={() => navigation.navigate('Dashboard')}
              >
                <Text style={styles.quickActionIcon}>📊</Text>
                <Text style={styles.quickActionText}>Dashboard</Text>
              </TouchableOpacity>
            )}
            {user && (
              <TouchableOpacity
                style={styles.quickAction}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={styles.quickActionIcon}>👤</Text>
                <Text style={styles.quickActionText}>Perfil</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Modules */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Módulos Disponibles
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.modulesContainer}>
              {modules.map((module) => (
                <TouchableOpacity
                  key={module.id}
                  style={[styles.moduleCard, { backgroundColor: module.color }]}
                >
                  <Text style={styles.moduleIcon}>{module.icon}</Text>
                  <Text style={styles.moduleName}>{module.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Businesses */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Negocios Destacados
          </Text>
          {loading ? (
            <View style={styles.loadingContainer}>
              <Text>Cargando negocios...</Text>
            </View>
          ) : (
            <View style={styles.businessesContainer}>
              {filteredBusinesses.map((business) => (
                <Card
                  key={business.id}
                  style={styles.businessCard}
                  onPress={() => navigation.navigate('Business', { businessId: business.id })}
                >
                  <Card.Content>
                    <View style={styles.businessHeader}>
                      <View style={styles.businessInfo}>
                        <Text variant="titleMedium" style={styles.businessName}>
                          {business.name}
                        </Text>
                        <Text variant="bodyMedium" style={styles.businessDescription}>
                          {business.description}
                        </Text>
                        <View style={styles.businessModules}>
                          {business.modules.map((module) => (
                            <Chip
                              key={module}
                              style={styles.moduleChip}
                              textStyle={styles.moduleChipText}
                            >
                              {module}
                            </Chip>
                          ))}
                        </View>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          )}
        </View>

        {/* Auth Section */}
        {!user && (
          <View style={styles.authSection}>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              ¿Tienes un negocio?
            </Text>
            <Text variant="bodyLarge" style={styles.authDescription}>
              Únete a prograMate y lleva tu negocio al siguiente nivel digital
            </Text>
            <View style={styles.authButtons}>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('Register')}
                style={styles.authButton}
              >
                Registrar mi negocio
              </Button>
              <Button
                mode="outlined"
                onPress={() => navigation.navigate('Login')}
                style={styles.authButton}
              >
                Ya tengo cuenta
              </Button>
            </View>
          </View>
        )}
      </ScrollView>

      {/* FAB for Cart */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          style={styles.fab}
          onPress={() => navigation.navigate('Cart')}
          label={`${totalItems} items`}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    color: '#6b7280',
    marginTop: 4,
  },
  searchbar: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#111827',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
  },
  modulesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  moduleCard: {
    width: 100,
    height: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  moduleIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  moduleName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#fff',
    textAlign: 'center',
  },
  businessesContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  businessCard: {
    marginBottom: 8,
  },
  businessHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  businessInfo: {
    flex: 1,
  },
  businessName: {
    fontWeight: 'bold',
    color: '#111827',
  },
  businessDescription: {
    color: '#6b7280',
    marginTop: 4,
  },
  businessModules: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 4,
  },
  moduleChip: {
    backgroundColor: '#22c55e',
  },
  moduleChipText: {
    color: '#fff',
    fontSize: 10,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  authSection: {
    padding: 20,
    backgroundColor: '#22c55e',
    margin: 20,
    borderRadius: 12,
  },
  authDescription: {
    color: '#fff',
    marginTop: 8,
    marginBottom: 16,
  },
  authButtons: {
    gap: 12,
  },
  authButton: {
    borderRadius: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#22c55e',
  },
});

export default HomeScreen;
