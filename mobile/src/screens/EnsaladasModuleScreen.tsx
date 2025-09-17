import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert, TouchableOpacity } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button } from 'react-native-paper';
import { ensaladasService, Salad, Ingredient } from '../services/EnsaladasService';
import { useCart } from '../contexts/CartContext';
import ProductItem from '../components/ProductItem';
import { Product } from '../types';

interface EnsaladasModuleScreenProps {
  businessId: string;
  onClose?: () => void;
}

const EnsaladasModuleScreen: React.FC<EnsaladasModuleScreenProps> = ({ 
  businessId, 
  onClose 
}) => {
  const [salads, setSalads] = useState<Salad[]>([]);
  const [filteredSalads, setFilteredSalads] = useState<Salad[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showCustomSalad, setShowCustomSalad] = useState<boolean>(false);
  
  const { getTotalItems, getCartSummary } = useCart();

  const categories = ['Ensaladas Clásicas', 'Ensaladas Mediterráneas', 'Ensaladas Italianas', 'Ensaladas Personalizadas'];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterSalads();
  }, [salads, selectedCategory, searchQuery]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Inicializar datos de ejemplo si no existen
      await ensaladasService.initializeSampleData();
      
      // Cargar ensaladas e ingredientes
      const [saladsData, ingredientsData] = await Promise.all([
        ensaladasService.getSalads(),
        ensaladasService.getIngredients(),
      ]);
      
      setSalads(saladsData);
      setIngredients(ingredientsData);
    } catch (error) {
      console.error('Error cargando datos:', error);
      Alert.alert('Error', 'No se pudieron cargar las ensaladas');
    } finally {
      setLoading(false);
    }
  };

  const filterSalads = () => {
    let filtered = [...salads];

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter(salad => salad.category === selectedCategory);
    }

    // Filtrar por búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(salad =>
        salad.name.toLowerCase().includes(query) ||
        salad.description.toLowerCase().includes(query) ||
        salad.ingredients.some(ing => ing.toLowerCase().includes(query))
      );
    }

    setFilteredSalads(filtered);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleSaladPress = (salad: Salad) => {
    // Aquí podrías navegar a una pantalla de detalle de la ensalada
    console.log('Ensalada seleccionada:', salad);
  };

  const handleCreateCustomSalad = () => {
    setShowCustomSalad(true);
  };

  const renderSalad = ({ item }: { item: Salad }) => (
    <ProductItem
      product={item as Product}
      onPress={handleSaladPress}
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
        <Title style={styles.emptyTitle}>No hay ensaladas</Title>
        <Paragraph style={styles.emptyText}>
          {searchQuery 
            ? 'No se encontraron ensaladas que coincidan con tu búsqueda'
            : 'No hay ensaladas disponibles en este momento'
          }
        </Paragraph>
      </Card.Content>
    </Card>
  );

  const renderCustomSaladButton = () => (
    <Card style={styles.customSaladCard}>
      <Card.Content style={styles.customSaladContent}>
        <View style={styles.customSaladInfo}>
          <Title style={styles.customSaladTitle}>🥗 Crea tu Ensalada</Title>
          <Paragraph style={styles.customSaladText}>
            Personaliza tu ensalada con los ingredientes que más te gusten
          </Paragraph>
        </View>
        <Button
          mode="contained"
          onPress={handleCreateCustomSalad}
          style={styles.customSaladButton}
          labelStyle={styles.customSaladButtonText}
        >
          Crear
        </Button>
      </Card.Content>
    </Card>
  );

  const cartSummary = getCartSummary();
  const totalItems = getTotalItems();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🥗 Ensaladas</Text>
        <Text style={styles.subtitle}>Frescas y personalizadas</Text>
      </View>

      {/* Búsqueda */}
      <Searchbar
        placeholder="Buscar ensaladas..."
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
          Todas
        </Chip>
        {categories.map(renderCategoryChip)}
      </View>

      {/* Botón de ensalada personalizada */}
      {renderCustomSaladButton()}

      {/* Lista de ensaladas */}
      <FlatList
        data={filteredSalads}
        renderItem={renderSalad}
        keyExtractor={(item) => item.id}
        numColumns={1}
        contentContainerStyle={styles.saladsList}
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
  customSaladCard: {
    margin: 16,
    marginBottom: 8,
    elevation: 4,
    backgroundColor: '#e8f5e8',
  },
  customSaladContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customSaladInfo: {
    flex: 1,
    marginRight: 16,
  },
  customSaladTitle: {
    fontSize: 18,
    color: '#2e7d32',
    marginBottom: 4,
  },
  customSaladText: {
    fontSize: 14,
    color: '#4caf50',
  },
  customSaladButton: {
    backgroundColor: '#4caf50',
  },
  customSaladButtonText: {
    color: '#fff',
    fontSize: 12,
  },
  saladsList: {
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

export default EnsaladasModuleScreen;
