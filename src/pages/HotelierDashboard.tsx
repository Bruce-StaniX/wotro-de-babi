
import React, { useState } from 'react';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import Header from '@/components/Header';
import DashboardHeader from '@/components/hotelier/DashboardHeader';
import DashboardTabs from '@/components/hotelier/DashboardTabs';
import PersonalizedDashboard from '@/components/hotelier/PersonalizedDashboard';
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

  const handleNavigateToSubscription = () => {
    setActiveTab('subscription');
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      <DashboardHeader 
        onNavigateToSettings={handleNavigateToSettings}
        onNavigateToSubscription={handleNavigateToSubscription}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <DashboardTabs />

          <TabsContent value="overview" className="space-y-6">
            <PersonalizedDashboard />
            <HotelierStats stats={stats} />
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
