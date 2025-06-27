
import React from 'react';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Building2,
  Calendar,
  BarChart3,
  MessageSquare,
  Settings,
  TrendingUp,
  Users,
  DollarSign
} from 'lucide-react';

const DashboardTabs = () => {
  return (
    <div className="mb-8 overflow-x-auto">
      <TabsList className="w-full bg-gray-800 p-1 h-auto">
        <div className="flex flex-wrap gap-1 w-full">
          <TabsTrigger 
            value="overview" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Vue d'ensemble
          </TabsTrigger>
          <TabsTrigger 
            value="hotels" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Building2 className="w-4 h-4 mr-2" />
            Établissements
          </TabsTrigger>
          <TabsTrigger 
            value="availability" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Disponibilités
          </TabsTrigger>
          <TabsTrigger 
            value="pricing" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Tarification
          </TabsTrigger>
          <TabsTrigger 
            value="staff" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Users className="w-4 h-4 mr-2" />
            Personnel
          </TabsTrigger>
          <TabsTrigger 
            value="analytics" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
          <TabsTrigger 
            value="loyalty" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Users className="w-4 h-4 mr-2" />
            Fidélité
          </TabsTrigger>
          <TabsTrigger 
            value="calendar" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Calendriers
          </TabsTrigger>
          <TabsTrigger 
            value="reputation" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Réputation
          </TabsTrigger>
          <TabsTrigger 
            value="notifications" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger 
            value="settings" 
            className="flex-shrink-0 px-4 py-3 text-sm data-[state=active]:bg-[#F6B800] data-[state=active]:text-black whitespace-nowrap"
          >
            <Settings className="w-4 h-4 mr-2" />
            Paramètres
          </TabsTrigger>
        </div>
      </TabsList>
    </div>
  );
};

export default DashboardTabs;
