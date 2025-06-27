
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import Index from '@/pages/Index';
import HotelDetails from '@/pages/HotelDetails';
import KeycloakLogin from '@/pages/KeycloakLogin';
import About from '@/pages/About';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import ClientMessaging from '@/pages/ClientMessaging';
import HotelierDashboard from '@/pages/HotelierDashboard';
import Forbidden from '@/pages/Forbidden';
import ScreenshotProtection from '@/components/ScreenshotProtection';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';
import { KeycloakAuthProvider } from '@/hooks/useKeycloakAuth';
import { RoleProtectedRoute } from '@/components/auth/RoleProtectedRoute';
import OptimizationPage from './pages/OptimizationPage';
import ConsentBanner from '@/components/ConsentBanner';

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <KeycloakAuthProvider>
        <QueryClientProvider client={queryClient}>
          <AnalyticsProvider>
            <ScreenshotProtection>
              <div>
                <Toaster />
                <ConsentBanner />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/hotel/:hotelId" element={<HotelDetails />} />
                  <Route path="/login" element={<KeycloakLogin />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/messages" element={<ClientMessaging />} />
                  <Route 
                    path="/hotelier" 
                    element={
                      <RoleProtectedRoute allowedRoles={['hotelier', 'super-admin']}>
                        <HotelierDashboard />
                      </RoleProtectedRoute>
                    } 
                  />
                  <Route path="/403" element={<Forbidden />} />
                  <Route path="/optimization" element={<OptimizationPage />} />
                </Routes>
              </div>
            </ScreenshotProtection>
          </AnalyticsProvider>
        </QueryClientProvider>
      </KeycloakAuthProvider>
    </BrowserRouter>
  );
}

export default App;
