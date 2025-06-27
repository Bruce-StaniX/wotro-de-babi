import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';
import Index from '@/pages/Index';
import HotelDetails from '@/pages/HotelDetails';
import Profile from '@/pages/Profile';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ConsentBanner from '@/components/ConsentBanner';
import ScreenshotProtection from '@/components/ScreenshotProtection';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';
import { useAnalytics } from '@/components/analytics/AnalyticsProvider';
import { KeycloakAuthProvider } from '@/hooks/useKeycloakAuth';
import OptimizationPage from './pages/OptimizationPage';

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <KeycloakAuthProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AnalyticsProvider>
              <Toaster />
              <ConsentBanner />
              <ScreenshotProtection />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/hotel/:hotelId" element={<HotelDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/optimization" element={<OptimizationPage />} />
              </Routes>
            </AnalyticsProvider>
          </AuthProvider>
        </QueryClientProvider>
      </KeycloakAuthProvider>
    </BrowserRouter>
  );
}

export default App;
