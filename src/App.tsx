
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScreenshotProtection from "@/components/ScreenshotProtection";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { PerformanceMonitor } from "@/components/analytics/PerformanceMonitor";
import { SimpleAuthProvider } from "@/hooks/useSimpleAuth";
import { SimpleAuthButton } from "@/components/auth/SimpleAuthButton";
import { ConsentProvider } from "@/hooks/useConsent";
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
import SimpleLogin from "./pages/SimpleLogin";
import ResetPassword from "./pages/ResetPassword";
import Forbidden from "./pages/Forbidden";
import NotFound from "./pages/NotFound";
import ClientMessaging from "./pages/ClientMessaging";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SimpleAuthProvider>
      <ConsentProvider>
        <AnalyticsProvider>
          <TooltipProvider>
            <ScreenshotProtection>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                {/* Header avec bouton d'authentification */}
                <div className="p-4 flex justify-between items-center border-b bg-[#121212] border-gray-700">
                  <h1 className="text-xl font-bold text-[#F6B800]">Wotro de Babi</h1>
                  <SimpleAuthButton />
                </div>
                
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/hotel/:id" element={<HotelDetails />} />
                  <Route path="/booking/:id" element={<BookingEnhanced />} />
                  <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                  <Route path="/gamification" element={<Gamification />} />
                  <Route path="/messages" element={<ClientMessaging />} />
                  <Route path="/login" element={<SimpleLogin />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/403" element={<Forbidden />} />
                  <Route path="/hotelier" element={<HotelierDashboard />} />
                  <Route path="/advertiser" element={<AdvertiserDashboard />} />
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
    </SimpleAuthProvider>
  </QueryClientProvider>
);

export default App;
