import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, Store, ArrowRight, CheckCircle } from 'lucide-react';
import { businessService } from '../services/businessService';
import { Business, Module } from '../types';

const HomePage: React.FC = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const data = await businessService.getVerifiedBusinesses();
        setBusinesses(data.slice(0, 6)); // Show only first 6 businesses
      } catch (error) {
        console.error('Error fetching businesses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, []);

  const modules: Module[] = [
    { id: 'verduleria', name: 'Verdulería', icon: '🥬', enabled: true, description: 'Frutas y verduras frescas' },
    { id: 'peluqueria', name: 'Peluquería', icon: '💇‍♀️', enabled: true, description: 'Citas y servicios de belleza' },
    { id: 'restaurante', name: 'Restaurante', icon: '🍽️', enabled: true, description: 'Menú y pedidos online' },
    { id: 'reservas', name: 'Reservas', icon: '📅', enabled: true, description: 'Sistema de reservas' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bienvenido a <span className="text-secondary-300">prograMate</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              La plataforma modular que revoluciona los negocios locales
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/mobile-app"
                className="btn btn-secondary btn-lg flex items-center justify-center space-x-2"
              >
                <QrCode className="w-5 h-5" />
                <span>App Móvil</span>
              </Link>
              <Link
                to="/register"
                className="btn btn-outline btn-lg bg-white text-primary-600 hover:bg-gray-50"
              >
                Crear Cuenta
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Cómo funciona?
            </h2>
            <p className="text-xl text-gray-600">
              Tres pasos simples para conectar con tu negocio favorito
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Escanea el QR</h3>
              <p className="text-gray-600">
                Cada negocio tiene su código QR único que te lleva directamente a su módulo
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">2. Navega el módulo</h3>
              <p className="text-gray-600">
                Explora el catálogo, haz pedidos o reserva citas según el tipo de negocio
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">3. ¡Listo!</h3>
              <p className="text-gray-600">
                Recibe confirmaciones por WhatsApp y notificaciones push
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Módulos disponibles
            </h2>
            <p className="text-xl text-gray-600">
              Cada negocio puede elegir qué módulos activar según su tipo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module) => (
              <div key={module.id} className="card card-hover text-center">
                <div className="text-4xl mb-4">{module.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{module.name}</h3>
                <p className="text-gray-600">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Businesses Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Negocios destacados
            </h2>
            <p className="text-xl text-gray-600">
              Descubre los negocios que ya están usando prograMate
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businesses.map((business) => (
                <div key={business.id} className="card card-hover">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Store className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{business.name}</h3>
                      <p className="text-sm text-gray-600">{business.businessType}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{business.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {business.modules.map((module) => (
                      <span key={module} className="badge badge-primary">
                        {module}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/business/${business.id}`}
                    className="btn btn-primary btn-sm w-full flex items-center justify-center space-x-2"
                  >
                    <span>Ver negocio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Tienes un negocio?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Únete a prograMate y lleva tu negocio al siguiente nivel digital
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="btn bg-white text-primary-600 hover:bg-gray-50 btn-lg"
            >
              Registrar mi negocio
            </Link>
            <Link
              to="/login"
              className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-primary-600"
            >
              Ya tengo cuenta
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
