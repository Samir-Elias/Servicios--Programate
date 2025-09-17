import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';
import ProductItem from '../components/ProductItem';
import { Product } from '../types';

interface PeluqueriaModuleScreenProps {
  businessId: string;
  onClose?: () => void;
}

const PeluqueriaModuleScreen: React.FC<PeluqueriaModuleScreenProps> = ({ 
  businessId, 
  onClose 
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  
  const { getTotalItems, getCartSummary } = useCart();

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Datos mock para peluquería
      const mockProducts: Product[] = [
        {
          id: 'peluqueria1',
          businessId: businessId,
          moduleType: 'peluqueria',
          name: 'Corte de Pelo Hombre',
          description: 'Corte moderno y a la moda para caballeros',
          price: 2000,
          category: 'Cortes',
          images: ['https://via.placeholder.com/150/8b5cf6/ffffff?text=Corte'],
          isAvailable: true,
          stockQuantity: 999,
          minOrderQuantity: 1,
          tags: ['estilo', 'barberia'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'peluqueria2',
          businessId: businessId,
          moduleType: 'peluqueria',
          name: 'Corte de Pelo Mujer',
          description: 'Corte elegante y moderno para damas',
          price: 2500,
          category: 'Cortes',
          images: ['https://via.placeholder.com/150/8b5cf6/ffffff?text=Corte+M'],
          isAvailable: true,
          stockQuantity: 999,
          minOrderQuantity: 1,
          tags: ['elegante', 'moderno'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'peluqueria3',
          businessId: businessId,
          moduleType: 'peluqueria',
          name: 'Tinte y Mechas',
          description: 'Cambio de look con tinte y mechas personalizadas',
          price: 4500,
          category: 'Coloración',
          images: ['https://via.placeholder.com/150/8b5cf6/ffffff?text=Tinte'],
          isAvailable: true,
          stockQuantity: 999,
          minOrderQuantity: 1,
          tags: ['color', 'glamour'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'peluqueria4',
          businessId: businessId,
          moduleType: 'peluqueria',
          name: 'Peinado para Eventos',
          description: 'Peinados especiales para bodas, quinceañeras y eventos',
          price: 3500,
          category: 'Peinados',
          images: ['https://via.placeholder.com/150/8b5cf6/ffffff?text=Peinado'],
          isAvailable: true,
          stockQuantity: 999,
          minOrderQuantity: 1,
          tags: ['eventos', 'especial'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'peluqueria5',
          businessId: businessId,
          moduleType: 'peluqueria',
          name: 'Tratamiento Capilar',
          description: 'Tratamiento nutritivo y reparador para el cabello',
          price: 3000,
          category: 'Tratamientos',
          images: ['https://via.placeholder.com/150/8b5cf6/ffffff?text=Tratamiento'],
          isAvailable: true,
          stockQuantity: 999,
          minOrderQuantity: 1,
          tags: ['nutritivo', 'reparador'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        }
      ];
      
      setProducts(mockProducts);
      setCategories(['Cortes', 'Coloración', 'Peinados', 'Tratamientos']);
    } catch (error) {
      console.error('Error cargando datos:', error);
      Alert.alert('Error', 'No se pudieron cargar los servicios');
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
    await loadData();
    setRefreshing(false);
  };

  const handleProductPress = (product: Product) => {
    console.log('Servicio seleccionado:', product);
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductItem
      product={item}
      onPress={handleProductPress}
      showAddButton={true}
      maxQuantity={1}
    />
  );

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

  const cartSummary = getCartSummary();
  const totalItems = getTotalItems();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>💇‍♀️ Peluquería</Text>
        <Text style={styles.subtitle}>Servicios de belleza profesional</Text>
      </View>

      {/* Búsqueda */}
      <Searchbar
        placeholder="Buscar servicios..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      {/* Categorías */}
      <View style={styles.categoriesContainer}>
        <Chip
          selected={selectedCategory === ''}
          onPress={() => setSelectedCategory('')}
          style={styles.categoryChip}
          textStyle={styles.categoryChipText}
        >
          Todos
        </Chip>
        {categories.map(renderCategoryChip)}
      </View>

      {/* Lista de servicios */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={1}
        contentContainerStyle={styles.productsList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#8b5cf6']}
            tintColor="#8b5cf6"
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          label={`${totalItems} servicios`}
          onPress={() => {
            console.log('Ir al carrito');
          }}
          style={styles.fab}
          color="#fff"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#8b5cf6',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#e8d5ff',
  },
  searchbar: {
    margin: 16,
    elevation: 2,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  categoryChipText: {
    fontSize: 12,
  },
  productsList: {
    padding: 8,
    paddingBottom: 80,
  },
  emptyCard: {
    margin: 16,
    elevation: 2,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    color: '#666',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#8b5cf6',
  },
});

export default PeluqueriaModuleScreen;
