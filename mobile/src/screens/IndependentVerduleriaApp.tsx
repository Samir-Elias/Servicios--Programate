import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList, Business, Product } from '../types';
import { businessService } from '../services/businessService';
import { productService } from '../services/productService';
import ProductItem from '../components/ProductItem';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FAB, Card, Title, Paragraph, Button } from 'react-native-paper';
import { useCart } from '../contexts/CartContext';

type IndependentVerduleriaAppRouteProp = RouteProp<RootStackParamList, 'BusinessStore'>;
type IndependentVerduleriaAppNavigationProp = StackNavigationProp<RootStackParamList, 'BusinessStore'>;

const IndependentVerduleriaApp: React.FC = () => {
  const route = useRoute<IndependentVerduleriaAppRouteProp>();
  const navigation = useNavigation<IndependentVerduleriaAppNavigationProp>();
  const { businessId } = route.params;
  const { itemCount, totalPrice } = useCart();

  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const fetchedBusiness = await businessService.getBusinessById(businessId);
        setBusiness(fetchedBusiness);

        // Obtener productos específicos de verdulería
        const fetchedProducts = await productService.getProductsByBusinessId(businessId);
        setProducts(fetchedProducts);
      } catch (err) {
        console.error('Error fetching business or products:', err);
        setError('No se pudo cargar la información del negocio o los productos.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [businessId]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#22c55e" />
        <Text style={styles.loadingText}>Cargando verdulería...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <Button mode="contained" onPress={() => navigation.goBack()} style={styles.backButton}>
          Volver
        </Button>
      </View>
    );
  }

  if (!business) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Verdulería no encontrada.</Text>
        <Button mode="contained" onPress={() => navigation.goBack()} style={styles.backButton}>
          Volver
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* Header con imagen de la verdulería */}
        <View style={styles.header}>
          <Image
            source={{ uri: business.coverImageUrl || 'https://via.placeholder.com/400x200/22c55e/ffffff?text=Verdulería' }}
            style={styles.coverImage}
          />
          <View style={styles.headerOverlay}>
            <Text style={styles.businessName}>{business.name}</Text>
            <Text style={styles.businessDescription}>{business.description}</Text>
            <View style={styles.businessInfo}>
              <Text style={styles.businessAddress}>
                📍 {business.address?.street}, {business.address?.city}
              </Text>
              <Text style={styles.businessPhone}>
                📞 {business.contactInfo?.phone}
              </Text>
            </View>
          </View>
        </View>

        {/* Información de la verdulería */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>🥬 Frutas y Verduras Frescas</Title>
            <Paragraph style={styles.cardDescription}>
              Productos frescos de la huerta, seleccionados diariamente para garantizar la mejor calidad.
            </Paragraph>
            <View style={styles.features}>
              <Text style={styles.feature}>✅ Productos frescos</Text>
              <Text style={styles.feature}>✅ Precios justos</Text>
              <Text style={styles.feature}>✅ Entrega rápida</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Productos */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>🍎 Nuestros Productos</Text>
          {products.length > 0 ? (
            products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                onPress={() => navigation.navigate('ProductDetail', { product })}
              />
            ))
          ) : (
            <Card style={styles.noProductsCard}>
              <Card.Content>
                <Text style={styles.noProductsText}>
                  No hay productos disponibles en este momento.
                </Text>
              </Card.Content>
            </Card>
          )}
        </View>

        {/* Información de contacto */}
        <Card style={styles.contactCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>📞 Contacto</Title>
            <Text style={styles.contactText}>
              ¿Tienes alguna pregunta? Contáctanos:
            </Text>
            <TouchableOpacity style={styles.whatsappButton}>
              <Text style={styles.whatsappText}>
                💬 WhatsApp: {business.contactInfo?.whatsapp || business.contactInfo?.phone}
              </Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* FAB para el carrito */}
      {itemCount > 0 && (
        <FAB
          icon="cart"
          label={`${itemCount} items - $${totalPrice.toFixed(0)}`}
          style={styles.fab}
          onPress={() => navigation.navigate('Cart')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scrollViewContent: {
    paddingBottom: 80, // Space for FAB
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#22c55e',
  },
  header: {
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 20,
  },
  businessName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  businessDescription: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
  },
  businessInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  businessAddress: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
  },
  businessPhone: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
    textAlign: 'right',
  },
  infoCard: {
    margin: 15,
    backgroundColor: '#fff',
    elevation: 3,
  },
  cardTitle: {
    color: '#22c55e',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardDescription: {
    color: '#666',
    marginBottom: 10,
  },
  features: {
    marginTop: 10,
  },
  feature: {
    color: '#22c55e',
    marginBottom: 5,
    fontSize: 14,
  },
  productsSection: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  noProductsCard: {
    backgroundColor: '#fff',
    elevation: 2,
  },
  noProductsText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  contactCard: {
    margin: 15,
    backgroundColor: '#fff',
    elevation: 3,
  },
  contactText: {
    color: '#666',
    marginBottom: 10,
  },
  whatsappButton: {
    backgroundColor: '#25D366',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  whatsappText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#22c55e',
  },
});

export default IndependentVerduleriaApp;
