
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScreenshotProtection from "@/components/ScreenshotProtection";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { PerformanceMonitor } from "@/components/analytics/PerformanceMonitor";
import { KeycloakAuthProvider } from "@/hooks/useKeycloakAuth";
import { ConsentProvider } from "@/hooks/useConsent";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { RoleProtectedRoute } from "@/components/auth/RoleProtectedRoute";
import Index from "./pages/Index";
import HotelDetails from "./pages/HotelDetails";
import About from "./pages/About";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Booking from "./pages/Booking";
import BookingEnhanced from "./pages/BookingEnhanced";
import BookingConfirmation from "./pages/BookingConfirmation";
import Gamification from "./pages/Gamification";
import HotelierDashboard from "./pages/HotelierDashboard";
import AdvertiserDashboard from "./pages/AdvertiserDashboard";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import KeycloakLogin from "./pages/KeycloakLogin";
import ResetPassword from "./pages/ResetPassword";
import Forbidden from "./pages/Forbidden";
import NotFound from "./pages/NotFound";
import ClientMessaging from "./pages/ClientMessaging";
import SecurityDashboard from "./pages/SecurityDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <KeycloakAuthProvider>
        <ConsentProvider>
          <AnalyticsProvider>
            <TooltipProvider>
              <ScreenshotProtection>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/hotel/:id" element={<HotelDetails />} />
                    <Route path="/booking/:id" element={<BookingEnhanced />} />
                    <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                    <Route path="/gamification" element={<Gamification />} />
                    <Route path="/messages" element={<ClientMessaging />} />
                    <Route path="/login" element={<KeycloakLogin />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/403" element={<Forbidden />} />
                    <Route path="/security" element={<SecurityDashboard />} />
                    <Route 
                      path="/super-admin" 
                      element={
                        <RoleProtectedRoute allowedRoles={['super-admin']}>
                          <SuperAdminDashboard />
                        </RoleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/hotelier" 
                      element={
                        <RoleProtectedRoute allowedRoles={['hotelier']}>
                          <HotelierDashboard />
                        </RoleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/advertiser" 
                      element={
                        <RoleProtectedRoute allowedRoles={['advertiser']}>
                          <AdvertiserDashboard />
                        </RoleProtectedRoute>
                      } 
                    />
                    <Route path="/about" element={<About />} />
                    <Route path="/terms" element={<TermsOfService />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  <PerformanceMonitor />
                </BrowserRouter>
              </ScreenshotProtection>
            </TooltipProvider>
          </AnalyticsProvider>
        </ConsentProvider>
      </KeycloakAuthProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
