import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, ArrowLeft, Camera, CameraOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const QRScannerPage: React.FC = () => {
  const navigate = useNavigate();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<string | null>(null);

  useEffect(() => {
    // Check for camera permission
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(() => {
        setHasPermission(true);
      })
      .catch(() => {
        setHasPermission(false);
      });
  }, []);

  const startScanning = () => {
    setIsScanning(true);
    // In a real implementation, you would use a QR scanner library
    // For now, we'll simulate scanning
    toast('Funcionalidad de escaneo QR en desarrollo');
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  // const handleQRCodeDetected = (data: string) => {
  //   setScannedData(data);
  //   setIsScanning(false);
  //   
  //   // Parse the QR code data to extract business ID and module
  //   try {
  //     const url = new URL(data);
  //     const pathParts = url.pathname.split('/');
  //     const businessId = pathParts[2];
  //     const moduleType = pathParts[4];
  //     
  //     if (businessId && moduleType) {
  //       navigate(`/business/${businessId}/module/${moduleType}`);
  //     } else if (businessId) {
  //       navigate(`/business/${businessId}`);
  //     } else {
  //       toast.error('Código QR no válido');
  //     }
  //   } catch (error) {
  //     toast.error('Código QR no válido');
  //   }
  // };

  if (hasPermission === false) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <CameraOff className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Permisos de cámara requeridos
            </h1>
            <p className="text-gray-600 mb-8">
              Necesitamos acceso a tu cámara para escanear códigos QR
            </p>
            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                1. Haz clic en el ícono de cámara en la barra de direcciones
              </p>
              <p className="text-sm text-gray-500">
                2. Selecciona "Permitir" para el acceso a la cámara
              </p>
              <p className="text-sm text-gray-500">
                3. Recarga la página
              </p>
            </div>
            <div className="mt-8">
              <Link to="/" className="btn btn-primary">
                Volver al inicio
              </Link>
            </div>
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
            <h1 className="text-3xl font-bold text-gray-900">Escanear QR</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scanner */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Escáner de Código QR</h2>
            
            {!isScanning ? (
              <div className="text-center py-12">
                <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Listo para escanear
                </h3>
                <p className="text-gray-600 mb-6">
                  Apunta la cámara hacia un código QR para acceder a un negocio
                </p>
                <button
                  onClick={startScanning}
                  className="btn btn-primary flex items-center space-x-2 mx-auto"
                >
                  <Camera className="w-5 h-5" />
                  <span>Iniciar Escaneo</span>
                </button>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-full h-64 bg-gray-900 rounded-lg mx-auto mb-4 flex items-center justify-center relative">
                  <div className="absolute inset-0 border-2 border-primary-500 rounded-lg animate-pulse"></div>
                  <Camera className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Escaneando...
                </h3>
                <p className="text-gray-600 mb-6">
                  Apunta la cámara hacia el código QR
                </p>
                <button
                  onClick={stopScanning}
                  className="btn btn-outline flex items-center space-x-2 mx-auto"
                >
                  <CameraOff className="w-5 h-5" />
                  <span>Detener</span>
                </button>
              </div>
            )}

            {scannedData && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Código QR detectado:</h4>
                <p className="text-sm text-green-700 break-all">{scannedData}</p>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">¿Cómo funciona?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-primary-600">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Encuentra un código QR</h4>
                    <p className="text-sm text-gray-600">
                      Busca códigos QR en negocios locales, menús o carteles
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-primary-600">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Escanea el código</h4>
                    <p className="text-sm text-gray-600">
                      Apunta la cámara hacia el código QR y espera a que se detecte
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-primary-600">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Accede al negocio</h4>
                    <p className="text-sm text-gray-600">
                      Serás redirigido automáticamente al módulo del negocio
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipos de códigos QR</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🥬</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Verdulería</h4>
                    <p className="text-sm text-gray-600">Catálogo de frutas y verduras</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">💇‍♀️</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Peluquería</h4>
                    <p className="text-sm text-gray-600">Reservas y servicios</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🍽️</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Restaurante</h4>
                    <p className="text-sm text-gray-600">Menú y pedidos online</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg">📅</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Reservas</h4>
                    <p className="text-sm text-gray-600">Sistema de reservas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">¿Problemas con el escáner?</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Asegúrate de que la cámara tenga buena iluminación</p>
                <p>• Mantén el código QR centrado en la pantalla</p>
                <p>• Verifica que el código QR sea de prograMate</p>
                <p>• Intenta acercar o alejar la cámara</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRScannerPage;
