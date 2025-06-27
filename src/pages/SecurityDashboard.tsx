
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import { PlayIntegrityAPI } from '@/components/security/PlayIntegrityAPI';
import { PentestManager } from '@/components/security/PentestManager';
import { SecurityMonitoring } from '@/components/security/SecurityMonitoring';
import { ComplianceAudit } from '@/components/security/ComplianceAudit';
import { Shield, Activity, FileCheck, Bug } from 'lucide-react';

const SecurityDashboard = () => {
  return (
    <div className="min-h-screen bg-[#121212]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#F6B800] mb-2">
            Dashboard Sécurité & Conformité
          </h1>
          <p className="text-gray-400">
            Surveillance et audit de sécurité en temps réel - Conformité RGPD & Loi ivoirienne 2013-450
          </p>
        </div>

        <Tabs defaultValue="monitoring" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800">
            <TabsTrigger value="monitoring" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <Activity className="w-4 h-4 mr-2" />
              Monitoring
            </TabsTrigger>
            <TabsTrigger value="integrity" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <Shield className="w-4 h-4 mr-2" />
              Intégrité
            </TabsTrigger>
            <TabsTrigger value="pentest" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <Bug className="w-4 h-4 mr-2" />
              Pentest
            </TabsTrigger>
            <TabsTrigger value="compliance" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <FileCheck className="w-4 h-4 mr-2" />
              Conformité
            </TabsTrigger>
          </TabsList>

          <TabsContent value="monitoring">
            <SecurityMonitoring />
          </TabsContent>

          <TabsContent value="integrity">
            <PlayIntegrityAPI />
          </TabsContent>

          <TabsContent value="pentest">
            <PentestManager />
          </TabsContent>

          <TabsContent value="compliance">
            <ComplianceAudit />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SecurityDashboard;
