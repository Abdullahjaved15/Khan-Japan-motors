import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

// Public Pages
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import CarDetail from './pages/CarDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import CustomerDashboard from './pages/CustomerDashboard';
import SalesStatistics from './pages/SalesStatistics';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminInventory from './pages/admin/AdminInventory';
import AdminAddEditCar from './pages/admin/AdminAddEditCar';
import AdminDeals from './pages/admin/AdminDeals';
import AdminSales from './pages/admin/AdminSales';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminMakers from './pages/admin/AdminMakers';
import AdminBannersSettings from './pages/admin/AdminBannersSettings';
import AdminRankings from './pages/admin/AdminRankings';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');

  const openAuthModal = (mode = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#08080A] text-slate-100 selection:bg-[#E10600] selection:text-white">
          <Routes>
            {/* Hidden Admin Portal Routes (Excluded from standard navigation) */}
            <Route path="/portal-x7q" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="inventory" element={<AdminInventory />} />
              <Route path="add-car" element={<AdminAddEditCar />} />
              <Route path="edit-car/:id" element={<AdminAddEditCar />} />
              <Route path="makers" element={<AdminMakers />} />
              <Route path="banners" element={<AdminBannersSettings />} />
              <Route path="rankings" element={<AdminRankings />} />
              <Route path="deals" element={<AdminDeals />} />
              <Route path="sales" element={<AdminSales />} />
              <Route path="customers" element={<AdminCustomers />} />
            </Route>

            {/* Public Layout Routes */}
            <Route
              path="*"
              element={
                <>
                  <Navbar onOpenAuthModal={openAuthModal} />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/sales-statistics" element={<SalesStatistics />} />
                      <Route path="/car/:id" element={<CarDetail onOpenAuthModal={openAuthModal} />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/dashboard" element={<CustomerDashboard />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                  <Footer />

                  {/* Customer Auth Modal */}
                  <AuthModal
                    isOpen={authModalOpen}
                    onClose={() => setAuthModalOpen(false)}
                    initialMode={authModalMode}
                  />
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
