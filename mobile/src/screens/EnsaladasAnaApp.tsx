import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Avatar, Text } from 'react-native-paper';
import { useEnsaladasCart } from '../contexts/EnsaladasCartContext';
import SaladItem from '../components/SaladItem';
import ModalCart from '../components/ModalCart';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';

const EnsaladasAnaApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showCartModal, setShowCartModal] = useState<boolean>(false);

  const { getTotalItems, getCartSummary, addToCart, getCartItem, updateQuantity } = useEnsaladasCart();

  useEffect(() => {
    loadBusinessData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadBusinessData = async () => {
    try {
      setLoading(true);

      // Datos específicos de Ensaladas Ana
      const businessData: Business = {
        id: 'ensaladas-ana',
        name: 'Ensaladas Ana',
        description: 'Ensaladas saludables y frescas',
        businessType: 'ensaladas',
        isVerified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        address: {
          street: 'Av. Córdoba 9876',
          city: 'Buenos Aires',
          state: 'CABA',
          zipCode: '1054',
          country: 'Argentina'
        },
        contactInfo: {
          phone: '+54 11 5555-1234',
          email: 'ana@ensaladas.com',
          whatsapp: '+54 11 5555-1234'
        }
      };
      setBusiness(businessData);

      // Productos específicos de ensaladas
      const ensaladaProducts: Product[] = [
        {
          id: 'cesar',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada César',
          description: 'Lechuga romana, crutones, parmesano y aderezo César clásico',
          detailedDescription: 'Una ensalada clásica y elegante con lechuga romana fresca, crutones dorados, queso parmesano rallado y nuestro aderezo César casero. Perfecta para quienes buscan un sabor tradicional y delicioso.',
          price: 1200,
          category: 'Clásicas',
          images: ['https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 15,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['clásica', 'pollo', 'queso'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'mediterranea',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada Mediterránea',
          description: 'Lechuga, tomate, pepino, aceitunas, queso feta y aderezo de limón',
          detailedDescription: 'Una explosión de sabores mediterráneos con lechuga fresca, tomates cherry, pepino crujiente, aceitunas kalamata, queso feta auténtico y un aderezo de limón y aceite de oliva extra virgen.',
          price: 1300,
          category: 'Mediterráneas',
          images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 12,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['mediterránea', 'fresca', 'queso feta'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'quinoa',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada de Quinoa',
          description: 'Quinoa, vegetales frescos, aguacate y aderezo de limón',
          detailedDescription: 'Una opción nutritiva y deliciosa con quinoa cocida, una mezcla vibrante de vegetales frescos como pimientos, cebolla morada y pepino, aguacate cremoso y un aderezo ligero de limón y hierbas.',
          price: 2800,
          category: 'Superfoods',
          images: ['https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 10,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['saludable', 'quinoa', 'superfood'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'caprese',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada Caprese',
          description: 'Tomate, mozzarella fresca, albahaca y aceite de oliva',
          detailedDescription: 'La clásica ensalada italiana con tomates maduros, mozzarella de búfala fresca, hojas de albahaca aromática y un chorrito de aceite de oliva extra virgen. Simplicidad y sabor en cada bocado.',
          price: 1500,
          category: 'Italiana',
          images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 8,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['italiana', 'mozzarella', 'tomate'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'griega',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada Griega',
          description: 'Tomate, pepino, cebolla morada, aceitunas y queso feta',
          detailedDescription: 'Una ensalada refrescante con tomates jugosos, pepino crujiente, cebolla morada, aceitunas kalamata, queso feta y un aderezo de aceite de oliva y orégano. Un viaje a las islas griegas.',
          price: 1400,
          category: 'Mediterráneas',
          images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 14,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['griega', 'fresca', 'orégano'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'asiatica',
          businessId: 'ensaladas-ana',
          moduleType: 'ensaladas',
          name: 'Ensalada Asiática',
          description: 'Repollo, zanahoria, pepino, maní y aderezo de jengibre',
          detailedDescription: 'Una explosión de sabores asiáticos con repollo crujiente, zanahoria rallada, pepino fresco, maní tostado y un aderezo picante de jengibre y soja. Perfecta para los amantes de la cocina oriental.',
          price: 1600,
          category: 'Asiática',
          images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 11,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['asiática', 'jengibre', 'picante'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ];
      setProducts(ensaladaProducts);

      // Categorías específicas de ensaladas
      const ensaladaCategories = ['Clásicas', 'Mediterráneas', 'Superfoods', 'Italiana', 'Asiática'];
      setCategories(ensaladaCategories);

    } catch (error) {
      console.error('Error cargando datos de Ensaladas Ana:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos de las ensaladas');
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
    console.log('Ensalada seleccionada:', product);
  };

  const handleWhatsAppOrder = () => {
    if (!business?.contactInfo?.whatsapp) return;

    const cartSummary = getCartSummary();
    const message = `Hola Ana! Quiero pedir las siguientes ensaladas:\n\n${cartSummary.items.map(item =>
      `• ${item.product.name} x${item.quantity} - $${item.product.price * item.quantity}`
    ).join('\n')}\n\nTotal: $${cartSummary.totalPrice.toFixed(0)}\n\n¿Cuánto tiempo tarda en estar listo?`;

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
      <SaladItem
        salad={item}
        quantity={quantity}
        onAdd={() => addToCart(item, 1)}
        onRemove={() => updateQuantity(item.id, Math.max(0, quantity - 1))}
        maxQuantity={5}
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

  const cartSummary = getCartSummary();
  const totalItems = getTotalItems();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando Ensaladas Ana...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando las ensaladas</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header de Ensaladas Ana */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>🥗 Ensaladas Ana</Text>
          <Text style={styles.businessSubtitle}>Ensaladas saludables y frescas</Text>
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
          placeholder="Buscar ensaladas..."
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

      {/* Lista de ensaladas */}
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
            colors={['#10b981']}
            tintColor="#10b981"
          />
        }
        ListEmptyComponent={renderEmptyState}
      />

      {/* FAB del carrito */}
      {totalItems > 0 && (
        <FAB
          icon="cart"
          style={styles.cartFAB}
          onPress={() => setShowCartModal(true)}
          label={`${totalItems} ensaladas`}
        />
      )}

      {/* Modal del carrito */}
      <ModalCart
        onSendOrder={(orderData) => {
          console.log('Pedido de ensaladas enviado:', orderData);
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
    backgroundColor: '#10b981',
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
    backgroundColor: '#10b981',
  },
});

export default EnsaladasAnaApp;
