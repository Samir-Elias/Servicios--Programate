import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { orderService } from '../services/orderService';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft,
  CreditCard,
  MapPin,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';

const CartPage: React.FC = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState({
    type: 'pickup' as 'pickup' | 'delivery' | 'dine_in',
    address: '',
    phone: '',
    instructions: ''
  });

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Debes iniciar sesión para hacer un pedido');
      return;
    }

    if (items.length === 0) {
      toast.error('Tu carrito está vacío');
      return;
    }

    setIsProcessing(true);

    try {
      // Create order
      const order = {
        businessId: items[0].product.businessId, // Assuming all items are from same business
        moduleType: items[0].product.moduleType,
        items: items.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          unitPrice: item.product.price,
          totalPrice: item.product.price * item.quantity,
          selectedVariants: item.selectedVariants,
          customizations: item.customizations
        })),
        subtotal: getTotalPrice(),
        taxAmount: getTotalPrice() * 0.21, // 21% VAT
        discountAmount: 0,
        totalAmount: getTotalPrice() * 1.21,
        deliveryInfo: deliveryInfo.type !== 'pickup' ? deliveryInfo : undefined,
        notes: '',
        metadata: {}
      };

      await orderService.createOrder({
        ...order,
        customerId: user?.id || ''
      });
      clearCart();
      toast.success('¡Pedido realizado exitosamente!');
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Error al procesar el pedido');
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Tu carrito está vacío</h1>
            <p className="text-gray-600 mb-8">
              Agrega algunos productos para comenzar tu pedido
            </p>
            <Link to="/" className="btn btn-primary">
              Explorar productos
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Mi Carrito</h1>
          </div>
          <div className="text-sm text-gray-600">
            {items.length} {items.length === 1 ? 'producto' : 'productos'}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={`${item.product.id}-${JSON.stringify(item.selectedVariants)}`} className="cart-item">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {item.product.images && item.product.images.length > 0 ? (
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <ShoppingCart className="w-8 h-8 text-gray-400" />
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-medium text-gray-900 truncate">
                    {item.product.name}
                  </h3>
                  <p className="text-sm text-gray-600 truncate">
                    {item.product.description}
                  </p>
                  
                  {/* Variants */}
                  {item.selectedVariants && item.selectedVariants.length > 0 && (
                    <div className="mt-2">
                      {item.selectedVariants.map((variant, index) => (
                        <span key={index} className="text-xs text-gray-500">
                          {variant.name}: {variant.value}
                          {variant.priceModifier > 0 && ` (+$${variant.priceModifier})`}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-semibold text-primary-600">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-1 bg-gray-100 rounded-md text-sm font-medium min-w-[3rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="space-y-6">
            {/* Delivery Options */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Opciones de Entrega</h3>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="deliveryType"
                    value="pickup"
                    checked={deliveryInfo.type === 'pickup'}
                    onChange={(e) => setDeliveryInfo({...deliveryInfo, type: e.target.value as any})}
                    className="mr-3"
                  />
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>Retirar en local</span>
                  </div>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="deliveryType"
                    value="delivery"
                    checked={deliveryInfo.type === 'delivery'}
                    onChange={(e) => setDeliveryInfo({...deliveryInfo, type: e.target.value as any})}
                    className="mr-3"
                  />
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>Delivery</span>
                  </div>
                </label>
              </div>

              {deliveryInfo.type === 'delivery' && (
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    placeholder="Dirección de entrega"
                    value={deliveryInfo.address}
                    onChange={(e) => setDeliveryInfo({...deliveryInfo, address: e.target.value})}
                    className="input"
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono de contacto"
                    value={deliveryInfo.phone}
                    onChange={(e) => setDeliveryInfo({...deliveryInfo, phone: e.target.value})}
                    className="input"
                  />
                  <textarea
                    placeholder="Instrucciones especiales (opcional)"
                    value={deliveryInfo.instructions}
                    onChange={(e) => setDeliveryInfo({...deliveryInfo, instructions: e.target.value})}
                    className="input"
                    rows={3}
                  />
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen del Pedido</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Impuestos (21%)</span>
                  <span className="font-medium">${(getTotalPrice() * 0.21).toFixed(2)}</span>
                </div>
                {deliveryInfo.type === 'delivery' && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery</span>
                    <span className="font-medium">$5.00</span>
                  </div>
                )}
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-primary-600">
                      ${(getTotalPrice() * 1.21 + (deliveryInfo.type === 'delivery' ? 5 : 0)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isProcessing || !user}
                className="btn btn-primary w-full mt-6 flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <div className="spinner"></div>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span>Procesar Pedido</span>
                  </>
                )}
              </button>

              {!user && (
                <p className="text-sm text-gray-600 text-center mt-2">
                  <Link to="/login" className="text-primary-600 hover:text-primary-500">
                    Inicia sesión
                  </Link>{' '}
                  para procesar el pedido
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
