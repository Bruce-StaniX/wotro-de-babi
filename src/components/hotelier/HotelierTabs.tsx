
import React from 'react';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  Building2, 
  Calendar, 
  TrendingUp, 
  Percent, 
  MessageSquare, 
  Crown, 
  Settings 
} from 'lucide-react';

const HotelierTabs = () => {
  return (
    <TabsList className="grid w-full grid-cols-8 bg-gray-800 mb-6">
      <TabsTrigger 
        value="overview" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <BarChart3 className="w-4 h-4 mr-2" />
        Vue d'ensemble
      </TabsTrigger>
      
      <TabsTrigger 
        value="hotels" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <Building2 className="w-4 h-4 mr-2" />
        Établissements
      </TabsTrigger>
      
      <TabsTrigger 
        value="calendar" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <Calendar className="w-4 h-4 mr-2" />
        Calendrier
      </TabsTrigger>
      
      <TabsTrigger 
        value="pricing" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <TrendingUp className="w-4 h-4 mr-2" />
        Prix dynamiques
      </TabsTrigger>
      
      <TabsTrigger 
        value="promos" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <Percent className="w-4 h-4 mr-2" />
        Promotions
      </TabsTrigger>
      
      <TabsTrigger 
        value="messages" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <MessageSquare className="w-4 h-4 mr-2" />
        Messagerie
      </TabsTrigger>
      
      <TabsTrigger 
        value="subscription" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <Crown className="w-4 h-4 mr-2" />
        Abonnement
      </TabsTrigger>
      
      <TabsTrigger 
        value="settings" 
        className="text-gray-300 data-[state=active]:text-[#F6B800] flex items-center"
      >
        <Settings className="w-4 h-4 mr-2" />
        Paramètres
      </TabsTrigger>
    </TabsList>
  );
};

export default HotelierTabs;
