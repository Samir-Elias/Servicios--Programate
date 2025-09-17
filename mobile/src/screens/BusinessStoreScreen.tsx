import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Avatar } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';
import ProductItem from '../components/ProductItem';
import VerduleriaProductItem from '../components/VerduleriaProductItem';
import SaladItem from '../components/SaladItem';
import ModalCart from '../components/ModalCart';
import { Product, Business } from '../types';
import { productService } from '../services/productService';
import { businessService } from '../services/businessService';

interface BusinessStoreScreenProps {
  businessId: string;
  onClose?: () => void;
}

const BusinessStoreScreen: React.FC<BusinessStoreScreenProps> = ({ 
  businessId, 
  onClose 
}) => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showCartModal, setShowCartModal] = useState<boolean>(false);
  
  const { getTotalItems, getCartSummary, addToCart, getCartItem, updateQuantity, getItems } = useCart();

  useEffect(() => {
    loadBusinessData();
  }, [businessId]);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadBusinessData = async () => {
    try {
      setLoading(true);
      
      // Cargar datos del negocio
      const businessData = await businessService.getBusinessById(businessId);
      setBusiness(businessData);
      
      // Cargar productos del negocio
      const productsData = await productService.getProductsByBusinessId(businessId);
      setProducts(productsData);
      
      // Extraer categorías únicas
      const uniqueCategories = [...new Set(productsData.map(p => p.category))];
      setCategories(uniqueCategories);
      
    } catch (error) {
      console.error('Error cargando datos del negocio:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos del negocio');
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
    console.log('Producto seleccionado:', product);
  };

  const handleWhatsAppOrder = () => {
    if (!business?.contactInfo?.whatsapp) return;
    
    const cartSummary = getCartSummary();
    const message = `Hola! Quiero hacer un pedido:\n\n${cartSummary.items.map(item => 
      `• ${item.product.name} x${item.quantity} - $${item.product.price * item.quantity}`
    ).join('\n')}\n\nTotal: $${cartSummary.total}`;
    
    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}&phone=${business.contactInfo.whatsapp}`;
    Linking.openURL(whatsappUrl);
  };

  const handleCall = () => {
    if (business?.contactInfo?.phone) {
      Linking.openURL(`tel:${business.contactInfo.phone}`);
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    // Usar componente específico según el tipo de negocio
    if (business?.businessType === 'verduleria') {
      return (
        <VerduleriaProductItem
          product={item}
          onPress={handleProductPress}
          showAddButton={true}
        />
      );
    } else if (business?.businessType === 'ensaladas') {
      const cartItem = getCartItem(item.id);
      const quantity = cartItem ? cartItem.quantity : 0;
      
      return (
        <SaladItem
          salad={item}
          quantity={quantity}
          onAdd={() => addToCart(item, 1)}
          onRemove={() => updateQuantity(item.id, Math.max(0, quantity - 1))}
          maxQuantity={10}
        />
      );
    } else {
      // Componente genérico para otros tipos de negocio
      return (
        <ProductItem
          product={item}
          onPress={handleProductPress}
          showAddButton={true}
          maxQuantity={10}
        />
      );
    }
  };

  // Función para obtener el emoji y color según el tipo de negocio
  const getBusinessTheme = (businessType: string) => {
    switch (businessType) {
      case 'verduleria':
        return { emoji: '🥬', color: '#22c55e', title: 'Frutas y Verduras Frescas' };
      case 'ensaladas':
        return { emoji: '🥗', color: '#10b981', title: 'Ensaladas Saludables' };
      case 'peluqueria':
        return { emoji: '💇‍♀️', color: '#8b5cf6', title: 'Cortes y Peinados' };
      case 'restaurante':
        return { emoji: '🍽️', color: '#f59e0b', title: 'Comida Deliciosa' };
      default:
        return { emoji: '🏪', color: '#6b7280', title: 'Productos y Servicios' };
    }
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando tienda...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando la tienda</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header del Negocio - App Independiente */}
      <View style={[styles.businessHeader, { backgroundColor: getBusinessTheme(business.businessType).color }]}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>
            {getBusinessTheme(business.businessType).emoji} {business.name}
          </Text>
          <Text style={styles.businessDescription}>{business.description}</Text>
          <Text style={styles.businessSubtitle}>
            {getBusinessTheme(business.businessType).title}
          </Text>
          
          {/* Información de contacto */}
          <View style={styles.contactInfo}>
            {business.contactInfo?.phone && (
              <Button
                mode="outlined"
                onPress={handleCall}
                icon="phone"
                style={styles.contactButton}
                textColor="#fff"
              >
                Llamar
              </Button>
            )}
            {business.contactInfo?.whatsapp && (
              <Button
                mode="contained"
                onPress={handleWhatsAppOrder}
                icon="whatsapp"
                style={styles.contactButton}
              >
                WhatsApp
              </Button>
            )}
          </View>
        </View>
      </View>

      {/* Búsqueda */}
      <Searchbar
        placeholder={`Buscar en ${business.name}...`}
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
            colors={['#22c55e']}
            tintColor="#22c55e"
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          label={`${totalItems} items - $${cartSummary.total}`}
          onPress={() => setShowCartModal(true)}
          style={styles.fab}
          color="#fff"
        />
      )}

      {/* Modal del carrito */}
      <ModalCart
        visible={showCartModal}
        onClose={() => setShowCartModal(false)}
        isOpen={showCartModal}
        onSendOrder={(orderData) => {
          console.log('Pedido enviado:', orderData);
          // Aquí puedes implementar el envío del pedido
          setShowCartModal(false);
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  businessHeader: {
    backgroundColor: '#22c55e',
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
  businessDescription: {
    fontSize: 16,
    color: '#e8f5e8',
    textAlign: 'center',
    marginBottom: 8,
  },
  businessSubtitle: {
    fontSize: 14,
    color: '#e8f5e8',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  contactInfo: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    borderRadius: 20,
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
    backgroundColor: '#22c55e',
  },
});

export default BusinessStoreScreen;
