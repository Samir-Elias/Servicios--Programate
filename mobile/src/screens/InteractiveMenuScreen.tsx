import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, ImageBackground, Linking, Share } from 'react-native';
import { Text, Card, Button, Chip, FAB, Divider } from 'react-native-paper';
import { aiService, InteractiveMenu } from '../services/AIService';
import { Business } from '../types';

interface InteractiveMenuScreenProps {
  businessId: string;
  business: Business;
  isPublic?: boolean;
}

const InteractiveMenuScreen: React.FC<InteractiveMenuScreenProps> = ({ 
  businessId, 
  business, 
  isPublic = false 
}) => {
  const [menu, setMenu] = useState<InteractiveMenu | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    loadMenu();
  }, [businessId]);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const menuData = await aiService.getInteractiveMenu(businessId);
      setMenu(menuData);
    } catch (error) {
      console.error('Error cargando menú:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = () => {
    if (!menu) return [];
    const categories = [...new Set(menu.products.map(p => p.category))];
    return categories;
  };

  const getFilteredProducts = () => {
    if (!menu) return [];
    if (!selectedCategory) return menu.products;
    return menu.products.filter(p => p.category === selectedCategory);
  };

  const handleOrder = (productId: string) => {
    // En producción, esto abriría WhatsApp o el sistema de pedidos
    const product = menu?.products.find(p => p.id === productId);
    if (product) {
      const message = `Hola! Quiero pedir: ${product.name} - $${product.price}`;
      const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}&phone=${business.contactInfo?.whatsapp}`;
      Linking.openURL(whatsappUrl);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Mira el menú de ${business.name}: ${menu?.publicUrl}`,
        url: menu?.publicUrl,
        title: `Menú de ${business.name}`
      });
    } catch (error) {
      console.error('Error compartiendo:', error);
    }
  };

  const handleInstagram = () => {
    if (menu?.socialLinks.instagram) {
      Linking.openURL(`https://instagram.com/${menu.socialLinks.instagram}`);
    }
  };

  const handleWhatsApp = () => {
    if (business.contactInfo?.whatsapp) {
      Linking.openURL(`whatsapp://send?phone=${business.contactInfo.whatsapp}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Cargando menú...</Text>
      </View>
    );
  }

  if (!menu) {
    return (
      <View style={styles.errorContainer}>
        <Text>Error cargando el menú</Text>
      </View>
    );
  }

  const categories = getCategories();
  const filteredProducts = getFilteredProducts();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header con imagen de fondo */}
        <ImageBackground
          source={{ uri: menu.backgroundImage }}
          style={styles.header}
          imageStyle={styles.headerImage}
        >
          <View style={styles.headerOverlay}>
            <Text style={styles.businessName}>{menu.businessName}</Text>
            <Text style={styles.businessDescription}>{business.description}</Text>
            
            {/* Botones de acción */}
            <View style={styles.headerActions}>
              <Button
                mode="contained"
                onPress={handleWhatsApp}
                style={styles.actionButton}
                icon="whatsapp"
              >
                Pedir por WhatsApp
              </Button>
              <Button
                mode="outlined"
                onPress={handleShare}
                style={styles.actionButton}
                icon="share"
              >
                Compartir
              </Button>
            </View>
          </View>
        </ImageBackground>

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
          {categories.map((category) => (
            <Chip
              key={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
              style={styles.categoryChip}
              textStyle={styles.categoryChipText}
            >
              {category}
            </Chip>
          ))}
        </View>

        {/* Productos */}
        <View style={styles.productsContainer}>
          {filteredProducts.map((product) => (
            <Card key={product.id} style={styles.productCard}>
              <Card.Content>
                <View style={styles.productHeader}>
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productDescription}>{product.description}</Text>
                    <View style={styles.productTags}>
                      {product.tags.map((tag, index) => (
                        <Chip
                          key={index}
                          style={styles.tagChip}
                          textStyle={styles.tagText}
                        >
                          {tag}
                        </Chip>
                      ))}
                    </View>
                  </View>
                  <View style={styles.productPrice}>
                    <Text style={styles.priceText}>${product.price}</Text>
                    {!product.isAvailable && (
                      <Text style={styles.unavailableText}>Agotado</Text>
                    )}
                  </View>
                </View>
                
                {product.isAvailable && (
                  <Button
                    mode="contained"
                    onPress={() => handleOrder(product.id)}
                    style={styles.orderButton}
                    icon="whatsapp"
                  >
                    Pedir
                  </Button>
                )}
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Última actualización: {new Date(menu.lastUpdated).toLocaleDateString()}
          </Text>
          <View style={styles.socialLinks}>
            {menu.socialLinks.instagram && (
              <Button
                mode="text"
                onPress={handleInstagram}
                icon="instagram"
                textColor="#E4405F"
              >
                Instagram
              </Button>
            )}
            {menu.socialLinks.whatsapp && (
              <Button
                mode="text"
                onPress={handleWhatsApp}
                icon="whatsapp"
                textColor="#25D366"
              >
                WhatsApp
              </Button>
            )}
          </View>
        </View>
      </ScrollView>

      {/* FAB para compartir */}
      <FAB
        icon="share"
        style={styles.fab}
        onPress={handleShare}
        label="Compartir menú"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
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
  header: {
    height: 300,
    justifyContent: 'flex-end',
  },
  headerImage: {
    opacity: 0.8,
  },
  headerOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  businessName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  businessDescription: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  categoriesContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    flexWrap: 'wrap',
  },
  categoryChip: {
    backgroundColor: '#e8f5e8',
  },
  categoryChipText: {
    color: '#22c55e',
  },
  productsContainer: {
    padding: 16,
    gap: 16,
  },
  productCard: {
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  productTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tagChip: {
    backgroundColor: '#f0f0f0',
  },
  tagText: {
    fontSize: 10,
    color: '#666',
  },
  productPrice: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  unavailableText: {
    fontSize: 12,
    color: '#f44336',
    marginTop: 4,
  },
  orderButton: {
    backgroundColor: '#25D366',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  socialLinks: {
    flexDirection: 'row',
    gap: 16,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#22c55e',
  },
});

export default InteractiveMenuScreen;
