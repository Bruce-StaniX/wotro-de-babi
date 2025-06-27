import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  Calendar,
  BarChart3,
  CreditCard,
  Megaphone,
  MessageSquare,
  Plus,
  Settings,
  TrendingUp,
  Users,
  Eye,
  Clock,
  DollarSign
} from 'lucide-react';
import Header from '@/components/Header';
import HotelManagement from '@/components/hotelier/HotelManagement';
import DynamicPricing from '@/components/hotelier/DynamicPricing';
import HotelierStats from '@/components/hotelier/HotelierStats';
import SubscriptionManager from '@/components/hotelier/SubscriptionManager';
import PromoManager from '@/components/hotelier/PromoManager';
import HotelierMessaging from '@/components/hotelier/HotelierMessaging';
import BillingManager from '@/components/hotelier/BillingManager';
import AvailabilityCalendar from '@/components/hotelier/AvailabilityCalendar';
import NotificationCenter from '@/components/hotelier/NotificationCenter';
import AdvancedAnalytics from '@/components/hotelier/AdvancedAnalytics';
import StaffManagement from '@/components/hotelier/StaffManagement';
import LoyaltyProgram from '@/components/hotelier/LoyaltyProgram';
import CalendarIntegration from '@/components/hotelier/CalendarIntegration';
import ReputationManager from '@/components/hotelier/ReputationManager';
import HotelierSettings from '@/components/hotelier/HotelierSettings';

const HotelierDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for demonstration
  const stats = {
    totalViews: 1247,
    totalBookings: 89,
    revenue: 2850000,
    averageRating: 4.6,
    conversionRate: 7.1
  };

  const handleNavigateToBilling = () => {
    setActiveTab('billing');
  };

  const handleNavigateToSettings = () => {
    setActiveTab('settings');
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      
      <div className="border-b border-gray-800 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#F6B800]">Espace Hôtelier</h1>
              <p className="text-gray-400 mt-1">Gérez vos établissements et maximisez vos revenus</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-green-500 text-green-400">
                Plan Premium
              </Badge>
              <Button 
                variant="outline" 
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                onClick={handleNavigateToSettings}
              >
                <Settings className="w-4 h-4 mr-2" />
                Paramètres
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="mb-8 overflow-x-auto">
            <TabsList className="w-full bg-gray-800 p-1 h-auto">
              <div className="flex flex-wrap gap-1 w-full">
                <TabsTrigger 
                  value="overview" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <BarChart3 className="w-4 h-4 mr-1" />
                  Vue d'ensemble
                </TabsTrigger>
                <TabsTrigger 
                  value="hotels" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Building2 className="w-4 h-4 mr-1" />
                  Établissements
                </TabsTrigger>
                <TabsTrigger 
                  value="availability" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 mr-1" />
                  Disponibilités
                </TabsTrigger>
                <TabsTrigger 
                  value="pricing" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <DollarSign className="w-4 h-4 mr-1" />
                  Tarification
                </TabsTrigger>
                <TabsTrigger 
                  value="staff" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Users className="w-4 h-4 mr-1" />
                  Personnel
                </TabsTrigger>
                <TabsTrigger 
                  value="analytics" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Analytics
                </TabsTrigger>
                <TabsTrigger 
                  value="loyalty" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Users className="w-4 h-4 mr-1" />
                  Fidélité
                </TabsTrigger>
                <TabsTrigger 
                  value="calendar" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 mr-1" />
                  Calendriers
                </TabsTrigger>
                <TabsTrigger 
                  value="reputation" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Réputation
                </TabsTrigger>
                <TabsTrigger 
                  value="notifications" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger 
                  value="settings" 
                  className="flex-shrink-0 px-3 py-2 text-xs data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
                >
                  <Settings className="w-4 h-4 mr-1" />
                  Paramètres
                </TabsTrigger>
              </div>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Vues totales</p>
                      <p className="text-2xl font-bold text-[#F6B800]">{stats.totalViews.toLocaleString()}</p>
                    </div>
                    <Eye className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Réservations</p>
                      <p className="text-2xl font-bold text-[#F6B800]">{stats.totalBookings}</p>
                    </div>
                    <Calendar className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Revenus</p>
                      <p className="text-2xl font-bold text-[#F6B800]">{stats.revenue.toLocaleString()} FCFA</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Note moyenne</p>
                      <p className="text-2xl font-bold text-[#F6B800]">{stats.averageRating}/5</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Conversion</p>
                      <p className="text-2xl font-bold text-[#F6B800]">{stats.conversionRate}%</p>
                    </div>
                    <Users className="w-8 h-8 text-red-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <HotelierStats />
          </TabsContent>

          <TabsContent value="hotels">
            <HotelManagement />
          </TabsContent>

          <TabsContent value="availability">
            <AvailabilityCalendar />
          </TabsContent>

          <TabsContent value="pricing">
            <DynamicPricing />
          </TabsContent>

          <TabsContent value="staff">
            <StaffManagement />
          </TabsContent>

          <TabsContent value="analytics">
            <AdvancedAnalytics />
          </TabsContent>

          <TabsContent value="loyalty">
            <LoyaltyProgram />
          </TabsContent>

          <TabsContent value="calendar">
            <CalendarIntegration />
          </TabsContent>

          <TabsContent value="reputation">
            <ReputationManager />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationCenter />
          </TabsContent>

          <TabsContent value="promos">
            <PromoManager />
          </TabsContent>

          <TabsContent value="subscription">
            <SubscriptionManager onNavigateToBilling={handleNavigateToBilling} />
          </TabsContent>

          <TabsContent value="billing">
            <BillingManager />
          </TabsContent>

          <TabsContent value="messages">
            <HotelierMessaging />
          </TabsContent>

          <TabsContent value="settings">
            <HotelierSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HotelierDashboard;
