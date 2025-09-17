import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Avatar, Text } from 'react-native-paper';
import { useVerduleriaCart } from '../contexts/VerduleriaCartContext';
import VerduleriaProductItem from '../components/VerduleriaProductItem';
import ModalCart from '../components/ModalCart';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';
import { businessService } from '../services/businessService';

const VerduleriaMarcioApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showCartModal, setShowCartModal] = useState<boolean>(false);

  const { getTotalItems, getCartSummary, addToCart, getCartItem, updateQuantity } = useVerduleriaCart();

  useEffect(() => {
    loadBusinessData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadBusinessData = async () => {
    try {
      setLoading(true);

      // Datos específicos de Verdulería Marcio
      const businessData: Business = {
        id: 'verduleria-marcio',
        name: 'Verdulería Marcio',
        description: 'Frutas y verduras frescas de la huerta',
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
      };
      setBusiness(businessData);

      // Productos específicos de verdulería
      const productsData = await productService.getProductsByBusinessId('verduleria-marcio');
      setProducts(productsData);

      // Categorías específicas de verdulería
      const verduleriaCategories = ['Verduras', 'Frutas', 'Hierbas', 'Tubérculos'];
      setCategories(verduleriaCategories);

    } catch (error) {
      console.error('Error cargando datos de Verdulería Marcio:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos de la verdulería');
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
    const message = `Hola Marcio! Quiero hacer un pedido de verduras:\n\n${cartSummary.items.map(item =>
      `• ${item.product.name} x${item.quantity}kg - $${item.product.price * item.quantity}`
    ).join('\n')}\n\nTotal: $${cartSummary.totalPrice.toFixed(0)}\n\n¡Gracias!`;

    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}&phone=${business.contactInfo.whatsapp}`;
    Linking.openURL(whatsappUrl);
  };

  const handleCall = () => {
    if (business?.contactInfo?.phone) {
      Linking.openURL(`tel:${business.contactInfo.phone}`);
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const cartItem = getCartItem(item.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return (
      <VerduleriaProductItem
        product={item}
        onPress={handleProductPress}
        showAddButton={true}
        maxQuantity={20}
        quantity={quantity}
        onAdd={() => addToCart(item, 0.5)} // Agregar 0.5kg por defecto
        onRemove={() => updateQuantity(item.id, Math.max(0, quantity - 0.5))}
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
        <Text>Cargando Verdulería Marcio...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando la verdulería</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header de Verdulería Marcio */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>🥬 Verdulería Marcio</Text>
          <Text style={styles.businessSubtitle}>Frutas y verduras frescas de la huerta</Text>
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
              onPress={handleWhatsAppOrder}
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
          placeholder="Buscar frutas y verduras..."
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

      {/* Lista de productos */}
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
            colors={['#22c55e']}
            tintColor="#22c55e"
          />
        }
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          style={styles.cartFAB}
          onPress={() => setShowCartModal(true)}
          label={`${totalItems} items`}
        />
      )}

      {/* Modal del carrito */}
      <ModalCart
        onSendOrder={(orderData) => {
          console.log('Pedido enviado:', orderData);
          setShowCartModal(false);
        }}
        visible={showCartModal}
        onClose={() => setShowCartModal(false)}
        isOpen={showCartModal}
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
    paddingBottom: 100, // Espacio para el FAB
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 8,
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
  cartFAB: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#22c55e',
  },
});

export default VerduleriaMarcioApp;
