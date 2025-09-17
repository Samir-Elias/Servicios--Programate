import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';
import ProductItem from '../components/ProductItem';
import { Product } from '../types';

interface RestauranteModuleScreenProps {
  businessId: string;
  onClose?: () => void;
}

const RestauranteModuleScreen: React.FC<RestauranteModuleScreenProps> = ({ 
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
      
      // Datos mock para restaurante
      const mockProducts: Product[] = [
        {
          id: 'restaurante1',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Pizza Margherita',
          description: 'Clásica pizza con salsa de tomate, mozzarella y albahaca',
          price: 1800,
          category: 'Pizzas',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Pizza'],
          isAvailable: true,
          stockQuantity: 70,
          minOrderQuantity: 1,
          tags: ['italiana', 'cena'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'restaurante2',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Hamburguesa Clásica',
          description: 'Hamburguesa con lechuga, tomate, cebolla y salsa especial',
          price: 2500,
          category: 'Hamburguesas',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Burger'],
          isAvailable: true,
          stockQuantity: 50,
          minOrderQuantity: 1,
          tags: ['americana', 'almuerzo'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'restaurante3',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Pasta Carbonara',
          description: 'Pasta con salsa carbonara, panceta y queso parmesano',
          price: 2200,
          category: 'Pastas',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Pasta'],
          isAvailable: true,
          stockQuantity: 40,
          minOrderQuantity: 1,
          tags: ['italiana', 'cremosa'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'restaurante4',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Ensalada César',
          description: 'Lechuga, crutones, queso parmesano y aderezo César',
          price: 1500,
          category: 'Ensaladas',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Ensalada'],
          isAvailable: true,
          stockQuantity: 30,
          minOrderQuantity: 1,
          tags: ['light', 'almuerzo'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'restaurante5',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Milanesa Napolitana',
          description: 'Milanesa con jamón, queso y salsa de tomate',
          price: 2800,
          category: 'Platos Principales',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Milanesa'],
          isAvailable: true,
          stockQuantity: 25,
          minOrderQuantity: 1,
          tags: ['argentina', 'cena'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'restaurante6',
          businessId: businessId,
          moduleType: 'restaurante',
          name: 'Tiramisú',
          description: 'Postre italiano con café, mascarpone y cacao',
          price: 1200,
          category: 'Postres',
          images: ['https://via.placeholder.com/150/f59e0b/ffffff?text=Tiramisu'],
          isAvailable: true,
          stockQuantity: 20,
          minOrderQuantity: 1,
          tags: ['italiano', 'postre'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        }
      ];
      
      setProducts(mockProducts);
      setCategories(['Pizzas', 'Hamburguesas', 'Pastas', 'Ensaladas', 'Platos Principales', 'Postres']);
    } catch (error) {
      console.error('Error cargando datos:', error);
      Alert.alert('Error', 'No se pudieron cargar los platos');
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
    console.log('Plato seleccionado:', product);
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductItem
      product={item}
      onPress={handleProductPress}
      showAddButton={true}
      maxQuantity={5}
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
        <Title style={styles.emptyTitle}>No hay platos</Title>
        <Paragraph style={styles.emptyText}>
          {searchQuery 
            ? 'No se encontraron platos que coincidan con tu búsqueda'
            : 'No hay platos disponibles en este momento'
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
        <Text style={styles.title}>🍽️ Restaurante</Text>
        <Text style={styles.subtitle}>Comida casera y platos tradicionales</Text>
      </View>

      {/* Búsqueda */}
      <Searchbar
        placeholder="Buscar platos..."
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

      {/* Lista de platos */}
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
            colors={['#f59e0b']}
            tintColor="#f59e0b"
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          label={`${totalItems} platos`}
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
    backgroundColor: '#f59e0b',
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
    color: '#fef3c7',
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
    backgroundColor: '#f59e0b',
  },
});

export default RestauranteModuleScreen;
