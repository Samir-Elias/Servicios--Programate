import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QrCode, Smartphone, ArrowRight, Store, ShoppingCart, Calendar, Scissors } from 'lucide-react';
import { businessService } from '../services/businessService';
import { Business, Module } from '../types';

const ModuleAccessPage: React.FC = () => {
  const { businessId, moduleType } = useParams<{ businessId: string; moduleType: string }>();
  const navigate = useNavigate();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBusiness = async () => {
      try {
        if (businessId) {
          const businessData = await businessService.getBusinessById(businessId);
          setBusiness(businessData);
        }
      } catch (error) {
        console.error('Error loading business:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBusiness();
  }, [businessId]);

  const getModuleIcon = (moduleType: string) => {
    switch (moduleType) {
      case 'verduleria':
        return <Store className="w-8 h-8 text-green-600" />;
      case 'peluqueria':
        return <Scissors className="w-8 h-8 text-purple-600" />;
      case 'restaurante':
        return <ShoppingCart className="w-8 h-8 text-orange-600" />;
      case 'reservas':
        return <Calendar className="w-8 h-8 text-blue-600" />;
      default:
        return <Store className="w-8 h-8 text-gray-600" />;
    }
  };

  const getModuleName = (moduleType: string) => {
    switch (moduleType) {
      case 'verduleria':
        return 'Verdulería';
      case 'peluqueria':
        return 'Peluquería';
      case 'restaurante':
        return 'Restaurante';
      case 'reservas':
        return 'Reservas';
      default:
        return 'Módulo';
    }
  };

  const handleAccessModule = () => {
    if (businessId && moduleType) {
      navigate(`/business/${businessId}/module/${moduleType}`);
    }
  };

  const handleDownloadApp = () => {
    // En una implementación real, esto llevaría a las tiendas de apps
    window.open('https://play.google.com/store', '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">prograMate</h1>
                <p className="text-sm text-gray-600">Acceso directo al módulo</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {business ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Business Header */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-6 text-white">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
                  {getModuleIcon(moduleType || '')}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{business.name}</h2>
                  <p className="text-primary-100">{business.description}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="bg-white/20 px-2 py-1 rounded text-sm">
                      {getModuleName(moduleType || '')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Module Access Options */}
            <div className="p-6">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Accede al módulo de {getModuleName(moduleType || '')}
                </h3>
                <p className="text-gray-600">
                  Escanea el QR con la app móvil o accede desde el navegador
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Mobile App Option */}
                <div className="border border-gray-200 rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="w-8 h-8 text-primary-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    App Móvil (Recomendado)
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Descarga la app móvil para la mejor experiencia de usuario
                  </p>
                  <div className="space-y-3">
                    <button
                      onClick={handleDownloadApp}
                      className="w-full btn btn-primary"
                    >
                      Descargar App
                    </button>
                    <div className="text-sm text-gray-500">
                      <p>Luego escanea el QR con la app</p>
                    </div>
                  </div>
                </div>

                {/* Web Access Option */}
                <div className="border border-gray-200 rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="w-8 h-8 text-secondary-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Acceso Web
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Accede directamente desde tu navegador web
                  </p>
                  <button
                    onClick={handleAccessModule}
                    className="w-full btn btn-secondary"
                  >
                    Acceder al Módulo
                  </button>
                </div>
              </div>

              {/* QR Code Display */}
              <div className="mt-8 text-center">
                <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-lg">
                  <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    QR Code para {business.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Negocio no encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              El código QR no corresponde a un negocio válido
            </p>
            <button
              onClick={() => navigate('/')}
              className="btn btn-primary"
            >
              Volver al Inicio
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModuleAccessPage;
