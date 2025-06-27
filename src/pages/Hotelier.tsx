
import React, { useState } from 'react';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import Header from '@/components/Header';
import HotelierHeader from '@/components/hotelier/HotelierHeader';
import HotelierTabs from '@/components/hotelier/HotelierTabs';
import HotelierStats from '@/components/hotelier/HotelierStats';
import HotelManagement from '@/components/hotelier/HotelManagement';
import DynamicPricing from '@/components/hotelier/DynamicPricing';
import AvailabilityCalendar from '@/components/hotelier/AvailabilityCalendar';
import SubscriptionManager from '@/components/hotelier/SubscriptionManager';
import PromoManager from '@/components/hotelier/PromoManager';
import HotelierMessaging from '@/components/hotelier/HotelierMessaging';
import HotelierSettings from '@/components/hotelier/HotelierSettings';
import Footer from '@/components/Footer';

const Hotelier = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for demonstration
  const stats = {
    totalViews: 1247,
    totalBookings: 89,
    revenue: 2850000,
    averageRating: 4.6,
    conversionRate: 7.1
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
      <HotelierHeader 
        onNavigateToSettings={handleNavigateToSettings}
        onNavigateToSubscription={handleNavigateToSubscription}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <HotelierTabs />

          <TabsContent value="overview" className="space-y-6">
            <HotelierStats stats={stats} />
          </TabsContent>

          <TabsContent value="hotels">
            <HotelManagement />
          </TabsContent>

          <TabsContent value="calendar">
            <AvailabilityCalendar />
          </TabsContent>

          <TabsContent value="pricing">
            <DynamicPricing />
          </TabsContent>

          <TabsContent value="promos">
            <PromoManager />
          </TabsContent>

          <TabsContent value="messages">
            <HotelierMessaging />
          </TabsContent>

          <TabsContent value="subscription">
            <SubscriptionManager onNavigateToBilling={() => {}} />
          </TabsContent>

          <TabsContent value="settings">
            <HotelierSettings />
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Hotelier;
