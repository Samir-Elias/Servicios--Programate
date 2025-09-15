import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { businessService } from '../services/businessService';
import { Business } from '../types';
import { 
  Store, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  MessageCircle,
  QrCode,
  ArrowLeft,
  ShoppingBag
} from 'lucide-react';
import toast from 'react-hot-toast';

const BusinessPage: React.FC = () => {
  const { businessId } = useParams<{ businessId: string }>();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      if (!businessId) return;
      
      try {
        const data = await businessService.getBusinessById(businessId);
        setBusiness(data);
      } catch (error) {
        console.error('Error fetching business:', error);
        toast.error('Error al cargar el negocio');
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [businessId]);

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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>

        {/* Business Header */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
                <Store className="w-8 h-8 text-primary-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{business.name}</h1>
                <p className="text-gray-600">{business.description}</p>
                <div className="flex space-x-2 mt-2">
                  {business.modules.map((module) => (
                    <span key={module} className="badge badge-primary">
                      {module}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Link
                to={`/business/${business.id}/module/verduleria`}
                className="btn btn-primary flex items-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Catálogo</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Business Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Información de Contacto</h2>
              <div className="space-y-3">
                {business.contactInfo?.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-900">{business.contactInfo.phone}</span>
                  </div>
                )}
                {business.contactInfo?.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-900">{business.contactInfo.email}</span>
                  </div>
                )}
                {business.contactInfo?.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className="w-5 h-5 text-gray-400" />
                    <a 
                      href={business.contactInfo.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-500"
                    >
                      {business.contactInfo.website}
                    </a>
                  </div>
                )}
                {business.contactInfo?.whatsapp && (
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-gray-400" />
                    <a 
                      href={`https://wa.me/${business.contactInfo.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-500"
                    >
                      WhatsApp: {business.contactInfo.whatsapp}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Address */}
            {business.address && (
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Ubicación</h2>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-gray-900">{business.address.street}</p>
                    <p className="text-gray-600">
                      {business.address.city}, {business.address.state} {business.address.zipCode}
                    </p>
                    <p className="text-gray-600">{business.address.country}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Business Settings */}
            {business.settings && (
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Información del Negocio</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Moneda</p>
                    <p className="font-medium text-gray-900">{business.settings.currency}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Zona Horaria</p>
                    <p className="font-medium text-gray-900">{business.settings.timezone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Pedidos Online</p>
                    <p className="font-medium text-gray-900">
                      {business.settings.allowOnlineOrders ? 'Habilitado' : 'Deshabilitado'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Reservas</p>
                    <p className="font-medium text-gray-900">
                      {business.settings.allowReservations ? 'Habilitado' : 'Deshabilitado'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code */}
            <div className="card text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Código QR</h3>
              <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <QrCode className="w-16 h-16 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600">
                Escanea este código para acceder directamente al negocio
              </p>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
              <div className="space-y-3">
                {business.modules.map((module) => (
                  <Link
                    key={module}
                    to={`/business/${business.id}/module/${module}`}
                    className="btn btn-outline w-full justify-start"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Ver {module}
                  </Link>
                ))}
              </div>
            </div>

            {/* Business Status */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Verificado</span>
                  <span className={`badge ${business.isVerified ? 'badge-success' : 'badge-warning'}`}>
                    {business.isVerified ? 'Sí' : 'No'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Activo</span>
                  <span className={`badge ${business.isActive ? 'badge-success' : 'badge-danger'}`}>
                    {business.isActive ? 'Sí' : 'No'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessPage;
