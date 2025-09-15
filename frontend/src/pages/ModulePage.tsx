import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { businessService } from '../services/businessService';
import { productService } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import { Business, Product } from '../types';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Plus, 
  Minus,
  Search,
  Filter
} from 'lucide-react';
import toast from 'react-hot-toast';

const ModulePage: React.FC = () => {
  const { businessId, moduleType } = useParams<{ businessId: string; moduleType: string }>();
  const { addItem, getItemQuantity, updateQuantity } = useCart();
  const [business, setBusiness] = useState<Business | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!businessId || !moduleType) return;
      
      try {
        const [businessData, productsData] = await Promise.all([
          businessService.getBusinessById(businessId),
          productService.getProductsByBusinessAndModule(businessId, moduleType)
        ]);
        setBusiness(businessData);
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Error al cargar los datos');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [businessId, moduleType]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory && product.isAvailable;
  });

  const categories = Array.from(new Set(products.map(p => p.category)));

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    updateQuantity(productId, quantity);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Negocio no encontrado</h1>
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              to={`/business/${businessId}`}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{business.name}</h1>
              <p className="text-gray-600 capitalize">{moduleType} - {products.length} productos</p>
            </div>
          </div>
          <Link
            to="/cart"
            className="btn btn-primary flex items-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Ver Carrito</span>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input"
              >
                <option value="">Todas las categorías</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay productos disponibles</h3>
            <p className="text-gray-600">
              {searchTerm || selectedCategory 
                ? 'No se encontraron productos con los filtros aplicados'
                : 'Este módulo no tiene productos disponibles en este momento'
              }
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const quantity = getItemQuantity(product.id);
              return (
                <div key={product.id} className="card card-hover">
                  {/* Product Image */}
                  <div className="aspect-w-16 aspect-h-9 mb-4">
                    <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <ShoppingCart className="w-12 h-12 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        ${product.price}
                      </span>
                      <span className="badge badge-primary text-xs">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Variants */}
                  {product.variants && product.variants.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">Opciones:</p>
                      <div className="space-y-1">
                        {product.variants.map((variant, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{variant.name}: {variant.value}</span>
                            {variant.priceModifier > 0 && (
                              <span className="text-primary-600">+${variant.priceModifier}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Stock Info */}
                  {product.stockQuantity !== undefined && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600">
                        Stock: {product.stockQuantity} unidades
                      </p>
                    </div>
                  )}

                  {/* Add to Cart */}
                  <div className="flex items-center space-x-2">
                    {quantity > 0 ? (
                      <div className="flex items-center space-x-2 flex-1">
                        <button
                          onClick={() => handleUpdateQuantity(product.id, quantity - 1)}
                          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1 bg-gray-100 rounded-md text-sm font-medium">
                          {quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(product.id, quantity + 1)}
                          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="btn btn-primary flex-1 flex items-center justify-center space-x-2"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Agregar</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModulePage;
