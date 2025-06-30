
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/components/auth/AuthProvider";
import Index from "./pages/Index";
import About from "./pages/About";
import HotelDetails from "./pages/HotelDetails";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import BookingEnhanced from "./pages/BookingEnhanced";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import SimpleLogin from "./pages/SimpleLogin";
import KeycloakLogin from "./pages/KeycloakLogin";
import ClientMessaging from "./pages/ClientMessaging";
import Hotelier from "./pages/Hotelier";
import HotelierDashboard from "./pages/HotelierDashboard";
import HotelierSecureLogin from "./pages/HotelierSecureLogin";
import HotelierCodeRecovery from "./pages/HotelierCodeRecovery";
import AdminLogin from "./pages/AdminLogin";
import AdminCodeRecovery from "./pages/AdminCodeRecovery";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import EstablishmentAdmin from "./pages/EstablishmentAdmin";
import UserRoleManagement from "./pages/UserRoleManagement";
import AdvertiserDashboard from "./pages/AdvertiserDashboard";
import SecurityDashboard from "./pages/SecurityDashboard";
import OptimizationPage from "./pages/OptimizationPage";
import Gamification from "./pages/Gamification";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/hotel/:id" element={<HotelDetails />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/booking-confirmation" element={<BookingConfirmation />} />
              <Route path="/booking-enhanced" element={<BookingEnhanced />} />
              <Route path="/login" element={<Login />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/simple-login" element={<SimpleLogin />} />
              <Route path="/keycloak-login" element={<KeycloakLogin />} />
              <Route path="/messages" element={<ClientMessaging />} />
              <Route path="/hotelier-auth" element={<Hotelier />} />
              <Route path="/hotelier" element={<HotelierDashboard />} />
              <Route path="/hotelier-secure" element={<HotelierSecureLogin />} />
              <Route path="/hotelier-code-recovery" element={<HotelierCodeRecovery />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-code-recovery" element={<AdminCodeRecovery />} />
              <Route path="/super-admin" element={<SuperAdminDashboard />} />
              <Route path="/establishment-admin" element={<EstablishmentAdmin />} />
              <Route path="/admin/users" element={<UserRoleManagement />} />
              <Route path="/advertiser" element={<AdvertiserDashboard />} />
              <Route path="/security" element={<SecurityDashboard />} />
              <Route path="/optimization" element={<OptimizationPage />} />
              <Route path="/gamification" element={<Gamification />} />
              <Route path="/403" element={<Forbidden />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
