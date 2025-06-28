
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Index from '@/pages/Index';
import HotelDetails from '@/pages/HotelDetails';
import Booking from '@/pages/Booking';
import BookingConfirmation from '@/pages/BookingConfirmation';
import BookingEnhanced from '@/pages/BookingEnhanced';
import Login from '@/pages/Login';
import SimpleLogin from '@/pages/SimpleLogin';
import KeycloakLogin from '@/pages/KeycloakLogin';
import ResetPassword from '@/pages/ResetPassword';
import HotelierSecureLogin from '@/pages/HotelierSecureLogin';
import HotelierDashboard from '@/pages/HotelierDashboard';
import Hotelier from '@/pages/Hotelier';
import SuperAdminDashboard from '@/pages/SuperAdminDashboard';
import AdvertiserDashboard from '@/pages/AdvertiserDashboard';
import ClientMessaging from '@/pages/ClientMessaging';
import Gamification from '@/pages/Gamification';
import SecurityDashboard from '@/pages/SecurityDashboard';
import OptimizationPage from '@/pages/OptimizationPage';
import About from '@/pages/About';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import NotFound from '@/pages/NotFound';
import Forbidden from '@/pages/Forbidden';
import HotelierCodeRecovery from '@/pages/HotelierCodeRecovery';
import AdminLogin from '@/pages/AdminLogin';
import AdminCodeRecovery from '@/pages/AdminCodeRecovery';
import HotelierLogin from '@/components/hotelier/HotelierLogin';
import { RoleProtectedRoute } from '@/components/auth/RoleProtectedRoute';
import { HotelierProtection } from '@/components/auth/HotelierProtection';
import { HotelierAuthProtection } from '@/components/auth/HotelierAuthProtection';
import { AdminProtection } from '@/components/auth/AdminProtection';
import EstablishmentAdmin from '@/pages/EstablishmentAdmin';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { HotelierAuthProvider } from '@/hooks/useHotelierAuth';

// Créer une instance du QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <HotelierAuthProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/hotel/:id" element={<HotelDetails />} />
              <Route path="/booking/:id" element={<Booking />} />
              <Route path="/booking-confirmation" element={<BookingConfirmation />} />
              <Route path="/booking-enhanced/:id" element={<BookingEnhanced />} />
              <Route path="/login" element={<Login />} />
              <Route path="/simple-login" element={<SimpleLogin />} />
              <Route path="/keycloak-login" element={<KeycloakLogin />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/hotelier-login" element={<HotelierSecureLogin />} />
              <Route path="/hotelier-auth" element={<HotelierLogin />} />
              <Route path="/hotelier-code-recovery" element={<HotelierCodeRecovery />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-code-recovery" element={<AdminCodeRecovery />} />
              <Route 
                path="/hotelier" 
                element={
                  <HotelierProtection>
                    <Hotelier />
                  </HotelierProtection>
                } 
              />
              <Route 
                path="/hotelier-dashboard" 
                element={
                  <HotelierAuthProtection>
                    <HotelierDashboard />
                  </HotelierAuthProtection>
                } 
              />
              <Route 
                path="/super-admin" 
                element={
                  <RoleProtectedRoute allowedRoles={["super-admin"]}>
                    <SuperAdminDashboard />
                  </RoleProtectedRoute>
                } 
              />
              <Route 
                path="/advertiser-dashboard" 
                element={
                  <RoleProtectedRoute allowedRoles={["advertiser"]}>
                    <AdvertiserDashboard />
                  </RoleProtectedRoute>
                } 
              />
              <Route 
                path="/admin/establishments" 
                element={
                  <AdminProtection>
                    <EstablishmentAdmin />
                  </AdminProtection>
                } 
              />
              <Route path="/messages" element={<ClientMessaging />} />
              <Route path="/gamification" element={<Gamification />} />
              <Route path="/security" element={<SecurityDashboard />} />
              <Route path="/optimization" element={<OptimizationPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/403" element={<Forbidden />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </HotelierAuthProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
