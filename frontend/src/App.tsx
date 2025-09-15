import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import BusinessPage from './pages/BusinessPage';
import ModulePage from './pages/ModulePage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';
import QRScannerPage from './pages/QRScannerPage';
import MobileAppPage from './pages/MobileAppPage';
import ModuleAccessPage from './pages/ModuleAccessPage';
import VerduleriaModulePage from './pages/VerduleriaModulePage';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/business/:businessId" element={<BusinessPage />} />
                <Route path="/business/:businessId/module/:moduleType" element={<ModulePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/qr-scanner" element={<QRScannerPage />} />
                <Route path="/mobile-app" element={<MobileAppPage />} />
                <Route path="/access/:businessId/:moduleType" element={<ModuleAccessPage />} />
                <Route path="/verduleria/:businessId" element={<VerduleriaModulePage />} />
              </Routes>
            </main>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
