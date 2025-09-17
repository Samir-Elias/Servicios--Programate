import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph } from 'react-native-paper';
import { verduleriaService } from '../services/VerduleriaService';
import { useCart } from '../contexts/CartContext';
import ProductItem from '../components/ProductItem';
import { Product } from '../types';

interface VerduleriaModuleScreenProps {
  businessId: string;
  onClose?: () => void;
}

const VerduleriaModuleScreen: React.FC<VerduleriaModuleScreenProps> = ({ 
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
      
      // Inicializar datos de ejemplo si no existen
      await verduleriaService.initializeSampleData();
      
      // Cargar productos y categorías
      const [productsData, categoriesData] = await Promise.all([
        verduleriaService.getProducts(),
        verduleriaService.getCategories(),
      ]);
      
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error cargando datos:', error);
      Alert.alert('Error', 'No se pudieron cargar los productos');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filtrar por búsqueda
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
    // Aquí podrías navegar a una pantalla de detalle del producto
    console.log('Producto seleccionado:', product);
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductItem
      product={item}
      onPress={handleProductPress}
      showAddButton={true}
      maxQuantity={10}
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
        <Title style={styles.emptyTitle}>No hay productos</Title>
        <Paragraph style={styles.emptyText}>
          {searchQuery 
            ? 'No se encontraron productos que coincidan con tu búsqueda'
            : 'No hay productos disponibles en este momento'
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
        <Text style={styles.title}>🥬 Verdulería</Text>
        <Text style={styles.subtitle}>Frutas y verduras frescas</Text>
      </View>

      {/* Búsqueda */}
      <Searchbar
        placeholder="Buscar productos..."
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

      {/* Lista de productos */}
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
            colors={['#4CAF50']}
            tintColor="#4CAF50"
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          label={`${totalItems} items`}
          onPress={() => {
            // Aquí navegarías al carrito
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
    backgroundColor: '#4CAF50',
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
    color: '#e8f5e8',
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
    backgroundColor: '#4CAF50',
  },
});

export default VerduleriaModuleScreen;
