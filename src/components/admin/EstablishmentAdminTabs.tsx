
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TestTube, Settings, User, Shield, CreditCard, AlertTriangle } from 'lucide-react';
import { Hotel } from '@/types/hotel';
import EstablishmentEditor from '@/components/admin/EstablishmentEditor';
import AdTestPanel from '@/components/ads/AdTestPanel';
import { AdminCodeSettings } from '@/components/admin/AdminCodeSettings';
import HotelierCodeAdmin from '@/components/admin/HotelierCodeAdmin';
import HotelierAccountManager from '@/components/admin/HotelierAccountManager';
import SubscriptionManager from '@/components/admin/SubscriptionManager';
import ContractViolationManager from '@/components/admin/ContractViolationManager';
import EstablishmentQuickActions from './EstablishmentQuickActions';

interface EstablishmentAdminTabsProps {
  establishments: Hotel[];
  onEstablishmentsChange: (establishments: Hotel[]) => void;
  onReset: () => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const EstablishmentAdminTabs = ({
  establishments,
  onEstablishmentsChange,
  onReset,
  onExport,
  onImport
}: EstablishmentAdminTabsProps) => {
  return (
    <Tabs defaultValue="establishments" className="space-y-6">
      <TabsList className="grid w-full grid-cols-7 bg-gray-800">
        <TabsTrigger value="establishments" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          Établissements
        </TabsTrigger>
        <TabsTrigger value="subscriptions" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <CreditCard className="w-4 h-4 mr-1" />
          Abonnements
        </TabsTrigger>
        <TabsTrigger value="violations" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <AlertTriangle className="w-4 h-4 mr-1" />
          Violations
        </TabsTrigger>
        <TabsTrigger value="hoteliers" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <User className="w-4 h-4 mr-1" />
          Comptes Hôteliers
        </TabsTrigger>
        <TabsTrigger value="settings" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <Settings className="w-4 h-4 mr-1" />
          Paramètres
        </TabsTrigger>
        <TabsTrigger value="hotelier-code" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <Shield className="w-4 h-4 mr-1" />
          Code Hôtelier
        </TabsTrigger>
        <TabsTrigger value="admob" className="text-gray-300 data-[state=active]:text-[#F6B800]">
          <TestTube className="w-4 h-4 mr-1" />
          Test AdMob
        </TabsTrigger>
      </TabsList>

      <TabsContent value="establishments" className="space-y-6">
        <EstablishmentQuickActions
          establishments={establishments}
          onReset={onReset}
          onExport={onExport}
          onImport={onImport}
        />

        <EstablishmentEditor
          establishments={establishments}
          onEstablishmentsChange={onEstablishmentsChange}
        />
      </TabsContent>

      <TabsContent value="subscriptions">
        <SubscriptionManager />
      </TabsContent>

      <TabsContent value="violations">
        <ContractViolationManager />
      </TabsContent>

      <TabsContent value="hoteliers">
        <HotelierAccountManager />
      </TabsContent>

      <TabsContent value="settings">
        <AdminCodeSettings />
      </TabsContent>

      <TabsContent value="hotelier-code">
        <HotelierCodeAdmin />
      </TabsContent>

      <TabsContent value="admob">
        <AdTestPanel />
      </TabsContent>
    </Tabs>
  );
};

export default EstablishmentAdminTabs;
