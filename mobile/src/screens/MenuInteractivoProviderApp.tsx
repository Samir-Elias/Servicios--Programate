import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Alert, Linking } from 'react-native';
import { Searchbar, Chip, FAB, Card, Title, Paragraph, Button, Text, TextInput } from 'react-native-paper';
import FloatingNavigationBadge from '../components/FloatingNavigationBadge';
import { Product, Business } from '../types';
import { productService } from '../services/productService';

const MenuInteractivoProviderApp: React.FC = () => {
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

      // Datos específicos del Menú Interactivo para Proveedores
      const businessData: Business = {
        id: 'menu-interactivo-provider',
        name: 'Mi Menú Interactivo',
        description: 'Gestiona tu menú con IA - Modifica precios en tiempo real',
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
          email: 'proveedor@menuinteractivo.com',
          whatsapp: '+54 11 0000-0000'
        }
      };
      setBusiness(businessData);

      // Productos del menú interactivo
      const menuProducts: Product[] = [
        {
          id: 'hamburguesa-crispy',
          businessId: 'menu-interactivo-provider',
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
          businessId: 'menu-interactivo-provider',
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
          businessId: 'menu-interactivo-provider',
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
          businessId: 'menu-interactivo-provider',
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
          businessId: 'menu-interactivo-provider',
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
          businessId: 'menu-interactivo-provider',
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

    // Simular respuesta de IA para proveedores
    const query = aiQuery.toLowerCase();
    let response = '';

    if (query.includes('hamburguesa') && query.includes('subir')) {
      const newPrice = 3000;
      response = `✅ He actualizado el precio de la Hamburguesa Crispy a $${newPrice}. El cambio se ha aplicado automáticamente a tu menú público.`;
      // Aquí actualizarías el precio en la base de datos
      updateProductPrice('hamburguesa-crispy', newPrice);
    } else if (query.includes('pizza') && query.includes('bajar')) {
      const newPrice = 2800;
      response = `✅ He reducido el precio de la Pizza Margherita a $${newPrice}. El cambio se ha aplicado automáticamente a tu menú público.`;
      updateProductPrice('pizza-margherita', newPrice);
    } else if (query.includes('agregar') && query.includes('producto')) {
      response = `📝 Para agregar un nuevo producto, necesito que me proporciones: nombre, descripción, precio y categoría. ¿Qué producto quieres agregar?`;
    } else if (query.includes('eliminar') || query.includes('quitar')) {
      response = `🗑️ Para eliminar un producto del menú, necesito que me confirmes cuál quieres quitar. ¿Qué producto quieres eliminar?`;
    } else if (query.includes('estadísticas') || query.includes('ventas')) {
      response = `📊 Estadísticas de tu menú: 15 pedidos hoy, producto más vendido: Hamburguesa Crispy, ingresos: $45,000. ¿Quieres ver más detalles?`;
    } else {
      response = `🤖 Entiendo que quieres modificar tu menú. Puedo ayudarte a: cambiar precios, agregar productos, eliminar productos, actualizar descripciones o ver estadísticas. ¿Qué específicamente quieres hacer?`;
    }

    setAiResponse(response);
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === productId ? { ...product, price: newPrice } : product
      )
    );
  };

  const handleShareMenu = () => {
    const menuText = `🍽️ *Mi Menú Interactivo*\n\n${products.map(product => 
      `• ${product.name} - $${product.price}\n  ${product.description}`
    ).join('\n\n')}\n\n📱 Modifica precios con IA: ${business?.contactInfo?.whatsapp}`;

    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(menuText)}`;
    Linking.openURL(whatsappUrl);
  };

  const handleGenerateQR = () => {
    Alert.alert('QR Generado', 'Tu código QR para el menú interactivo ha sido generado. Los clientes pueden escanearlo para ver tu menú actualizado en tiempo real.');
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <Card style={styles.productCard}>
      <Card.Content>
        <View style={styles.productHeader}>
          <Text variant="titleMedium" style={styles.productName}>
            {item.name}
          </Text>
          <Text variant="headlineSmall" style={styles.productPrice}>
            ${item.price}
          </Text>
        </View>
        <Text variant="bodyMedium" style={styles.productDescription}>
          {item.description}
        </Text>
        <View style={styles.productTags}>
          {item.tags?.map((tag, index) => (
            <Chip key={index} style={styles.tagChip} textStyle={styles.tagText}>
              {tag}
            </Chip>
          ))}
        </View>
        <View style={styles.productActions}>
          <Button
            mode="outlined"
            onPress={() => {
              const newPrice = prompt(`Nuevo precio para ${item.name}:`, item.price.toString());
              if (newPrice && !isNaN(Number(newPrice))) {
                updateProductPrice(item.id, Number(newPrice));
              }
            }}
            style={styles.actionButton}
          >
            Editar Precio
          </Button>
          <Button
            mode="outlined"
            onPress={() => {
              Alert.alert('Eliminar Producto', `¿Estás seguro de que quieres eliminar ${item.name}?`, [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Eliminar', style: 'destructive', onPress: () => {
                  setProducts(prevProducts => prevProducts.filter(p => p.id !== item.id));
                }}
              ]);
            }}
            style={[styles.actionButton, styles.deleteButton]}
          >
            Eliminar
          </Button>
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
      {/* Header del Menú Interactivo para Proveedores */}
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>🤖 Mi Menú Interactivo</Text>
          <Text style={styles.businessSubtitle}>Gestiona tu menú con IA - Modifica precios en tiempo real</Text>
          <View style={styles.businessContact}>
            <Button
              icon="qrcode"
              mode="outlined"
              onPress={handleGenerateQR}
              style={styles.contactButton}
              labelStyle={styles.contactButtonLabel}
            >
              Generar QR
            </Button>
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

      {/* Chat de IA para Proveedores */}
      <Card style={styles.aiCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.aiTitle}>
            🤖 Asistente IA para Gestión de Menú
          </Text>
          <Text variant="bodySmall" style={styles.aiSubtitle}>
            Modifica precios, agrega productos o consulta estadísticas
          </Text>
          <TextInput
            style={styles.aiInput}
            value={aiQuery}
            onChangeText={setAiQuery}
            placeholder="Ej: 'la hamburguesa crispy subió 1500 pesos' o 'agregar producto'"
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
          placeholder="Buscar en tu menú..."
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

      {/* FAB para agregar producto */}
      <FAB
        icon="plus"
        style={styles.addFAB}
        onPress={() => {
          Alert.alert('Agregar Producto', 'Funcionalidad en desarrollo. Usa el chat de IA para agregar productos.');
        }}
        label="Agregar Producto"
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
    marginBottom: 4,
    color: '#f59e0b',
  },
  aiSubtitle: {
    color: '#6b7280',
    marginBottom: 12,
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
    paddingBottom: 100, // Espacio para el FAB
  },
  productCard: {
    marginBottom: 16,
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontWeight: 'bold',
    color: '#111827',
    flex: 1,
  },
  productPrice: {
    color: '#f59e0b',
    fontWeight: 'bold',
  },
  productDescription: {
    color: '#6b7280',
    marginBottom: 12,
  },
  productTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  tagChip: {
    backgroundColor: '#fef3c7',
  },
  tagText: {
    color: '#92400e',
    fontSize: 12,
  },
  productActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  deleteButton: {
    borderColor: '#ef4444',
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
  addFAB: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#f59e0b',
  },
});

export default MenuInteractivoProviderApp;
