import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './components/layout/MainLayout';
import { AdminLayout } from './components/layout/AdminLayout';
// Pages
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { VehicleCatalog } from './pages/customer/VehicleCatalog';
import { VehicleDetail } from './pages/customer/VehicleDetail';
import { ReservationFlow } from './pages/customer/ReservationFlow';
// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { VehicleManagement } from './pages/admin/VehicleManagement';
import { CustomerManagement } from './pages/admin/CustomerManagement';
import { ReservationManagement } from './pages/admin/ReservationManagement';
import { RentalManagement } from './pages/admin/RentalManagement';
import { PaymentsPage } from './pages/admin/PaymentsPage';
import { MaintenancePage } from './pages/admin/MaintenancePage';
import { ReportsPage } from './pages/admin/ReportsPage';
export const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/vehicles" element={<VehicleCatalog />} />
            <Route path="/vehicles/:id" element={<VehicleDetail />} />
            <Route path="/reserve/:id" element={<ReservationFlow />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Customer Routes */}
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="vehicles" element={<VehicleManagement />} />
            <Route path="customers" element={<CustomerManagement />} />
            <Route path="reservations" element={<ReservationManagement />} />
            <Route path="rentals" element={<RentalManagement />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="maintenance" element={<MaintenancePage />} />
            <Route path="reports" element={<ReportsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>);

};