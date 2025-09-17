import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Avatar, Text } from 'react-native-paper';
import { usePeluqueriaReservas } from '../contexts/PeluqueriaReservasContext';
import ProductItem from '../components/ProductItem';
import PeluqueriaCalendar from '../components/PeluqueriaCalendar';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';

const PeluqueriaCarlosApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showCalendarModal, setShowCalendarModal] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<Product | null>(null);

  const { getTotalReservas, getReservasSummary } = usePeluqueriaReservas();

  useEffect(() => {
    loadBusinessData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadBusinessData = async () => {
    try {
      setLoading(true);

      // Datos específicos de Peluquería Carlos
      const businessData: Business = {
        id: 'peluqueria-carlos',
        name: 'Peluquería Carlos',
        description: 'Cortes y peinados profesionales',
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

      // Productos específicos de peluquería
      const peluqueriaProducts: Product[] = [
        {
          id: 'corte-masculino',
          businessId: 'peluqueria-carlos',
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
          businessId: 'peluqueria-carlos',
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
          businessId: 'peluqueria-carlos',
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
          businessId: 'peluqueria-carlos',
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
        },
        {
          id: 'tratamiento-capilar',
          businessId: 'peluqueria-carlos',
          moduleType: 'peluqueria',
          name: 'Tratamiento Capilar',
          description: 'Tratamiento hidratante y reparador para el cabello',
          price: 6000,
          category: 'Tratamientos',
          images: ['https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 12,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['tratamiento', 'hidratante', 'reparador'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'barba',
          businessId: 'peluqueria-carlos',
          moduleType: 'peluqueria',
          name: 'Arreglo de Barba',
          description: 'Corte y arreglo de barba con navaja y tijera',
          price: 2500,
          category: 'Barba',
          images: ['https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 18,
          minOrderQuantity: 1,
          maxOrderQuantity: 1,
          tags: ['barba', 'navaja', 'arreglo'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ];
      setProducts(peluqueriaProducts);

      // Categorías específicas de peluquería
      const peluqueriaCategories = ['Cortes', 'Color', 'Eventos', 'Tratamientos', 'Barba'];
      setCategories(peluqueriaCategories);

    } catch (error) {
      console.error('Error cargando datos de Peluquería Carlos:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos de la peluquería');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    setFilteredProducts(filtered);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadBusinessData();
    setRefreshing(false);
  };

  const handleProductPress = (product: Product) => {
    setSelectedService(product);
    setShowCalendarModal(true);
  };

  const handleWhatsAppContact = () => {
    if (!business?.contactInfo?.whatsapp) return;

    const message = `Hola Carlos! Quiero consultar sobre tus servicios de peluquería. ¿Cuál es el próximo turno disponible?`;

    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}&phone=${business.contactInfo.whatsapp}`;
    Linking.openURL(whatsappUrl);
  };

  const handleCall = () => {
    if (business?.contactInfo?.phone) {
      Linking.openURL(`tel:${business.contactInfo.phone}`);
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    return (
      <ProductItem
        product={item}
        onPress={handleProductPress}
        showAddButton={false} // No mostrar botones de agregar, solo seleccionar para agendar
        maxQuantity={1}
        quantity={0}
        onAdd={() => {}} // No usar
        onRemove={() => {}} // No usar
      />
    );
  };

  const renderCategoryChip = (category: string) => (
    <Chip
      key={category}
      selected={selectedCategory === category}
      onPress={() => setSelectedCategory(
        selectedCategory === category ? '' : category
      )}
      style={styles.categoryChip}
      textStyle={styles.categoryChipText}
    >
      {category}
    </Chip>
  );

  const renderEmptyState = () => (
    <Card style={styles.emptyCard}>
      <Card.Content style={styles.emptyContent}>
        <Title style={styles.emptyTitle}>No hay servicios</Title>
        <Paragraph style={styles.emptyText}>
          {searchQuery
            ? 'No se encontraron servicios que coincidan con tu búsqueda'
            : 'No hay servicios disponibles en este momento'
          }
        </Paragraph>
      </Card.Content>
    </Card>
  );

  const reservasSummary = getReservasSummary();
  const totalReservas = getTotalReservas();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando Peluquería Carlos...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando la peluquería</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header de Peluquería Carlos */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>💇‍♀️ Peluquería Carlos</Text>
          <Text style={styles.businessSubtitle}>Cortes y peinados profesionales</Text>
          <View style={styles.businessContact}>
            <Button
              icon="phone"
              mode="outlined"
              onPress={handleCall}
              style={styles.contactButton}
              labelStyle={styles.contactButtonLabel}
            >
              Llamar
            </Button>
            <Button
              icon="whatsapp"
              mode="contained"
              onPress={handleWhatsAppContact}
              style={styles.contactButton}
              labelStyle={styles.contactButtonLabel}
            >
              WhatsApp
            </Button>
          </View>
        </View>
      </View>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Buscar servicios..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
      </View>

      {/* Categorías */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={({ item }) => renderCategoryChip(item)}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Lista de servicios */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsList}
        columnWrapperStyle={styles.productRow}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#8b5cf6']}
            tintColor="#8b5cf6"
          />
        }
        ListEmptyComponent={renderEmptyState}
      />

      {/* FAB de reservas */}
      {totalReservas > 0 && (
        <FAB
          icon="calendar"
          style={styles.reservasFAB}
          onPress={() => {
            // Aquí podrías abrir un modal con las reservas existentes
            Alert.alert('Mis Reservas', `Tienes ${totalReservas} reservas agendadas`);
          }}
          label={`${totalReservas} reservas`}
        />
      )}

      {/* Modal del calendario */}
      {selectedService && (
        <PeluqueriaCalendar
          service={selectedService}
          visible={showCalendarModal}
          onClose={() => {
            setShowCalendarModal(false);
            setSelectedService(null);
          }}
          onConfirm={(date, time, notes) => {
            console.log('Cita agendada:', { service: selectedService.name, date, time, notes });
            Alert.alert('¡Cita Agendada!', `Tu cita para ${selectedService.name} ha sido agendada para el ${date} a las ${time}`);
          }}
        />
      )}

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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  businessSubtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    opacity: 0.9,
  },
  businessContact: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    borderRadius: 20,
  },
  contactButtonLabel: {
    fontSize: 14,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchBar: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoriesContainer: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryChip: {
    marginRight: 8,
    backgroundColor: '#f3f4f6',
  },
  categoryChipText: {
    color: '#374151',
  },
  productsList: {
    padding: 16,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  emptyCard: {
    marginTop: 40,
    elevation: 2,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6b7280',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  reservasFAB: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#8b5cf6',
  },
});

export default PeluqueriaCarlosApp;
