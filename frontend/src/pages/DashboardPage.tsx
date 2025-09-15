import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { businessService } from '../services/businessService';
import { orderService } from '../services/orderService';
import { Business, Order } from '../types';
import { 
  Plus, 
  Store, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  QrCode,
  Eye,
  Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [businessesData, ordersData] = await Promise.all([
          businessService.getMyBusinesses(),
          orderService.getMyOrders()
        ]);
        setBusinesses(businessesData);
        setRecentOrders(ordersData.slice(0, 5)); // Show only recent 5 orders
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Error al cargar los datos del dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDeleteBusiness = async (businessId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este negocio?')) {
      try {
        await businessService.deleteBusiness(businessId);
        setBusinesses(businesses.filter(b => b.id !== businessId));
        toast.success('Negocio eliminado exitosamente');
      } catch (error) {
        toast.error('Error al eliminar el negocio');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Hola, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Bienvenido a tu dashboard de prograMate
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Store className="w-6 h-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Mis Negocios</p>
                <p className="text-2xl font-bold text-gray-900">{businesses.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-secondary-100 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-secondary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pedidos Totales</p>
                <p className="text-2xl font-bold text-gray-900">{recentOrders.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Este Mes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {recentOrders.filter(order => 
                    new Date(order.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                  ).length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Clientes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(recentOrders.map(order => order.customerId)).size}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Businesses */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Mis Negocios</h2>
              <Link
                to="/business/new"
                className="btn btn-primary btn-sm flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Nuevo Negocio</span>
              </Link>
            </div>

            {businesses.length === 0 ? (
              <div className="text-center py-8">
                <Store className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No tienes negocios registrados</p>
                <Link
                  to="/business/new"
                  className="btn btn-primary"
                >
                  Crear mi primer negocio
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {businesses.map((business) => (
                  <div key={business.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Store className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{business.name}</h3>
                        <p className="text-sm text-gray-600">{business.businessType}</p>
                        <div className="flex space-x-2 mt-1">
                          {business.modules.map((module) => (
                            <span key={module} className="badge badge-primary text-xs">
                              {module}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/business/${business.id}`}
                        className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                        title="Ver negocio"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDeleteBusiness(business.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Eliminar negocio"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Orders */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Pedidos Recientes</h2>
              <Link
                to="/orders"
                className="text-primary-600 hover:text-primary-500 text-sm font-medium"
              >
                Ver todos
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No tienes pedidos recientes</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">#{order.orderNumber}</h3>
                      <p className="text-sm text-gray-600">{order.moduleType}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`badge ${
                        order.status === 'PENDING' ? 'badge-warning' :
                        order.status === 'CONFIRMED' ? 'badge-primary' :
                        order.status === 'PREPARING' ? 'badge-warning' :
                        order.status === 'READY' ? 'badge-success' :
                        order.status === 'COMPLETED' ? 'badge-gray' :
                        'badge-danger'
                      }`}>
                        {order.status}
                      </span>
                      <p className="text-sm font-medium text-gray-900 mt-1">
                        ${order.totalAmount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Acciones Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/qr-scanner"
              className="card card-hover text-center group"
            >
              <QrCode className="w-8 h-8 text-primary-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-medium text-gray-900 mb-2">Escanear QR</h3>
              <p className="text-sm text-gray-600">Accede a un negocio escaneando su código QR</p>
            </Link>

            <Link
              to="/business/new"
              className="card card-hover text-center group"
            >
              <Plus className="w-8 h-8 text-secondary-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-medium text-gray-900 mb-2">Nuevo Negocio</h3>
              <p className="text-sm text-gray-600">Registra un nuevo negocio en la plataforma</p>
            </Link>

            <Link
              to="/profile"
              className="card card-hover text-center group"
            >
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-medium text-gray-900 mb-2">Mi Perfil</h3>
              <p className="text-sm text-gray-600">Actualiza tu información personal</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
