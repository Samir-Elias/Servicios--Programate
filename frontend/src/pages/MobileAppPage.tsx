import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, Download, ArrowRight, CheckCircle } from 'lucide-react';

const MobileAppPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
                <Smartphone className="w-10 h-10" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              App Móvil prograMate
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Accede a tus negocios favoritos con un simple escaneo de QR
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-secondary btn-lg flex items-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Descargar App</span>
              </button>
              <Link to="/" className="btn btn-outline-white btn-lg flex items-center space-x-2">
                <ArrowRight className="w-5 h-5" />
                <span>Ver Negocios</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo funciona?
            </h2>
            <p className="text-xl text-gray-600">
              Tres pasos simples para acceder a cualquier negocio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-10 h-10 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                1. Escanea el QR
              </h3>
              <p className="text-gray-600">
                Cada negocio tiene su código QR único. Simplemente escanéalo con la app móvil.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Smartphone className="w-10 h-10 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                2. Accede al módulo
              </h3>
              <p className="text-gray-600">
                La app te lleva directamente al módulo específico del negocio (menú, reservas, etc.).
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                3. ¡Disfruta!
              </h3>
              <p className="text-gray-600">
                Haz pedidos, reserva citas, o explora el catálogo según el tipo de negocio.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Características de la App
            </h2>
            <p className="text-xl text-gray-600">
              Todo lo que necesitas para conectar con los negocios locales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <QrCode className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Escáner QR Inteligente
              </h3>
              <p className="text-gray-600">
                Escanea códigos QR de cualquier negocio y accede instantáneamente a su módulo.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-secondary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Módulos Especializados
              </h3>
              <p className="text-gray-600">
                Cada negocio tiene su módulo personalizado: menús, reservas, catálogos, etc.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Notificaciones Push
              </h3>
              <p className="text-gray-600">
                Recibe confirmaciones de pedidos y actualizaciones en tiempo real.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Fácil Descarga
              </h3>
              <p className="text-gray-600">
                Disponible en App Store y Google Play Store para iOS y Android.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <ArrowRight className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Navegación Intuitiva
              </h3>
              <p className="text-gray-600">
                Interfaz simple y fácil de usar para todos los usuarios.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <QrCode className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Acceso Rápido
              </h3>
              <p className="text-gray-600">
                Sin necesidad de registrarse o descargar apps específicas de cada negocio.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Descarga la app móvil y comienza a explorar los negocios locales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-secondary btn-lg flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Descargar para iOS</span>
            </button>
            <button className="btn btn-outline-white btn-lg flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Descargar para Android</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAppPage;
