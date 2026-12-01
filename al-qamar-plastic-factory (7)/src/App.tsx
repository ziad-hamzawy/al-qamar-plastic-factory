/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductDetails from './components/ProductDetails';
import Services from './components/Services';
import WhyTrustUs from './components/WhyTrustUs';
import ExportCountries from './components/ExportCountries';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import MapSection from './components/MapSection';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ProductsPage from './components/ProductsPage';
import FavoritesPage from './components/FavoritesPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import DashboardOverview from './admin/DashboardOverview';
import ServicesManager from './admin/ServicesManager';
import StoreManager from './admin/StoreManager';
import ProtectedRoute from './admin/ProtectedRoute';
import UsersManager from './admin/UsersManager';
import Settings from './admin/Settings';

import { ToastProvider } from './components/Toast';
import { SettingsProvider } from './context/SettingsContext';

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyTrustUs />
      <ExportCountries />
      <Testimonials />
      <FAQ />
      <MapSection />
    </>
  );
}

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <SettingsProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen bg-[#fdfdfd] flex flex-col">
          <Routes>
            {/* Admin Routes - No Header/Footer */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="services" element={<ServicesManager />} />
              <Route path="store" element={<StoreManager />} />
              <Route path="users" element={<UsersManager />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* User Routes - With Header/Footer */}
            <Route
              path="/*"
              element={
                <>
                  <Header />
                  <main className="flex-grow">
                    <Routes>
                      <Route path="" element={<Home />} />
                      <Route path="product/:id" element={<ProductDetails />} />
                      <Route path="services" element={<ServicesPage />} />
                      <Route path="products" element={<ProductsPage />} />
                      <Route path="products/:categoryId" element={<ProductsPage />} />
                      <Route path="products/:categoryId/:subCategoryId" element={<ProductsPage />} />
                      <Route path="about" element={<AboutPage />} />
                      <Route path="favorites" element={<FavoritesPage />} />
                      <Route path="privacy" element={<PrivacyPolicy />} />
                    </Routes>
                  </main>
                  <Footer />
                  <WhatsAppButton />
                </>
              }
            />
          </Routes>
        </div>
      </Router>
      </ToastProvider>
    </SettingsProvider>
  );
}
