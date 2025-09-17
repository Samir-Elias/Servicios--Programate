import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Text, TextInput } from 'react-native-paper';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';

const MenuInteractivoApp: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [aiQuery, setAiQuery] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string>('');

  useEffect(() => {
    loadBusinessData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

  const loadBusinessData = async () => {
    try {
      setLoading(true);

      // Datos específicos del Menú Interactivo
      const businessData: Business = {
        id: 'menu-interactivo',
        name: 'Menú Interactivo',
        description: 'Modifica precios con IA - Comparte tu menú',
        businessType: 'interactivo',
        isVerified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        address: {
          street: 'Plataforma Digital',
          city: 'Online',
          state: 'Global',
          zipCode: '0000',
          country: 'Internet'
        },
        contactInfo: {
          phone: '+54 11 0000-0000',
          email: 'info@menuinteractivo.com',
          whatsapp: '+54 11 0000-0000'
        }
      };
      setBusiness(businessData);

      // Productos del menú interactivo
      const menuProducts: Product[] = [
        {
          id: 'hamburguesa-crispy',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Hamburguesa Crispy',
          description: 'Hamburguesa con pollo crispy, lechuga, tomate y mayonesa',
          price: 2500,
          category: 'Hamburguesas',
          images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 50,
          minOrderQuantity: 1,
          maxOrderQuantity: 10,
          tags: ['hamburguesa', 'pollo', 'crispy'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'pizza-margherita',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Pizza Margherita',
          description: 'Pizza con tomate, mozzarella y albahaca fresca',
          price: 3200,
          category: 'Pizzas',
          images: ['https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 30,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['pizza', 'margherita', 'queso'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'ensalada-cesar',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Ensalada César',
          description: 'Lechuga romana, crutones, parmesano y aderezo César',
          price: 1800,
          category: 'Ensaladas',
          images: ['https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 25,
          minOrderQuantity: 1,
          maxOrderQuantity: 8,
          tags: ['ensalada', 'cesar', 'lechuga'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'milanesa-papas',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Milanesa con Papas',
          description: 'Milanesa de carne con papas fritas caseras',
          price: 4500,
          category: 'Platos Principales',
          images: ['https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 20,
          minOrderQuantity: 1,
          maxOrderQuantity: 3,
          tags: ['milanesa', 'carne', 'papas'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'empanadas-carne',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Empanadas de Carne',
          description: 'Empanadas caseras rellenas de carne picada',
          price: 1800,
          category: 'Entradas',
          images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 40,
          minOrderQuantity: 1,
          maxOrderQuantity: 12,
          tags: ['empanadas', 'carne', 'caseras'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        },
        {
          id: 'brownie-helado',
          businessId: 'menu-interactivo',
          moduleType: 'interactivo',
          name: 'Brownie con Helado',
          description: 'Brownie de chocolate con helado de vainilla',
          price: 2200,
          category: 'Postres',
          images: ['https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop'],
          isAvailable: true,
          stockQuantity: 15,
          minOrderQuantity: 1,
          maxOrderQuantity: 5,
          tags: ['brownie', 'helado', 'chocolate'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        }
      ];
      setProducts(menuProducts);

      // Categorías del menú
      const menuCategories = ['Hamburguesas', 'Pizzas', 'Ensaladas', 'Platos Principales', 'Entradas', 'Postres'];
      setCategories(menuCategories);

    } catch (error) {
      console.error('Error cargando datos del menú interactivo:', error);
      Alert.alert('Error', 'No se pudieron cargar los datos del menú');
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

  const handleAIQuery = () => {
    if (!aiQuery.trim()) {
      Alert.alert('Error', 'Por favor ingresa una consulta');
      return;
    }

    // Simular respuesta de IA
    const query = aiQuery.toLowerCase();
    let response = '';

    if (query.includes('hamburguesa') && query.includes('subir')) {
      const newPrice = 3000;
      response = `He actualizado el precio de la Hamburguesa Crispy a $${newPrice}. ¿Te parece bien este precio?`;
      // Aquí actualizarías el precio en la base de datos
    } else if (query.includes('pizza') && query.includes('bajar')) {
      const newPrice = 2800;
      response = `He reducido el precio de la Pizza Margherita a $${newPrice}. ¿Confirmas este cambio?`;
    } else if (query.includes('agregar') && query.includes('producto')) {
      response = `Para agregar un nuevo producto, necesito que me proporciones: nombre, descripción, precio y categoría. ¿Qué producto quieres agregar?`;
    } else if (query.includes('eliminar') || query.includes('quitar')) {
      response = `Para eliminar un producto del menú, necesito que me confirmes cuál quieres quitar. ¿Qué producto quieres eliminar?`;
    } else {
      response = `Entiendo que quieres modificar el menú. Puedo ayudarte a: cambiar precios, agregar productos, eliminar productos o actualizar descripciones. ¿Qué específicamente quieres hacer?`;
    }

    setAiResponse(response);
  };

  const handleShareMenu = () => {
    const menuText = `🍽️ *Menú Interactivo*\n\n${products.map(product => 
      `• ${product.name} - $${product.price}\n  ${product.description}`
    ).join('\n\n')}\n\n📱 Modifica precios con IA: ${business?.contactInfo?.whatsapp}`;

    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(menuText)}`;
    Linking.openURL(whatsappUrl);
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <Card style={styles.productCard}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.productName}>
          {item.name}
        </Text>
        <Text variant="bodyMedium" style={styles.productDescription}>
          {item.description}
        </Text>
        <Text variant="headlineSmall" style={styles.productPrice}>
          ${item.price}
        </Text>
        <View style={styles.productTags}>
          {item.tags?.map((tag, index) => (
            <Chip key={index} style={styles.tagChip} textStyle={styles.tagText}>
              {tag}
            </Chip>
          ))}
        </View>
      </Card.Content>
    </Card>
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando Menú Interactivo...</Text>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando el menú</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header del Menú Interactivo */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>🤖 Menú Interactivo</Text>
          <Text style={styles.businessSubtitle}>Modifica precios con IA - Comparte tu menú</Text>
          <View style={styles.businessContact}>
            <Button
              icon="share"
              mode="contained"
              onPress={handleShareMenu}
              style={styles.contactButton}
              labelStyle={styles.contactButtonLabel}
            >
              Compartir Menú
            </Button>
          </View>
        </View>
      </View>

      {/* Chat de IA */}
      <Card style={styles.aiCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.aiTitle}>
            🤖 Asistente IA para Precios
          </Text>
          <TextInput
            style={styles.aiInput}
            value={aiQuery}
            onChangeText={setAiQuery}
            placeholder="Ej: 'la hamburguesa crispy subió 1500 pesos'"
            multiline
          />
          <Button
            mode="contained"
            onPress={handleAIQuery}
            style={styles.aiButton}
          >
            Enviar a IA
          </Button>
          {aiResponse && (
            <View style={styles.aiResponse}>
              <Text style={styles.aiResponseText}>{aiResponse}</Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Buscar en el menú..."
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
    backgroundColor: '#f59e0b',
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
  aiCard: {
    margin: 16,
    elevation: 2,
  },
  aiTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#f59e0b',
  },
  aiInput: {
    backgroundColor: '#f9fafb',
    marginBottom: 12,
  },
  aiButton: {
    backgroundColor: '#f59e0b',
    marginBottom: 12,
  },
  aiResponse: {
    backgroundColor: '#f0f9ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0ea5e9',
  },
  aiResponseText: {
    color: '#0c4a6e',
    fontStyle: 'italic',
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
  productCard: {
    marginBottom: 16,
    elevation: 2,
  },
  productName: {
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  productDescription: {
    color: '#6b7280',
    marginBottom: 12,
  },
  productPrice: {
    color: '#f59e0b',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  productTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#fef3c7',
  },
  tagText: {
    color: '#92400e',
    fontSize: 12,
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
});

export default MenuInteractivoApp;
