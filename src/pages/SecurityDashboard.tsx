
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import { PlayIntegrityAPI } from '@/components/security/PlayIntegrityAPI';
import { PentestManager } from '@/components/security/PentestManager';
import { SecurityMonitoring } from '@/components/security/SecurityMonitoring';
import { ComplianceAudit } from '@/components/security/ComplianceAudit';
import { SlackAlerts } from '@/components/analytics/SlackAlerts';
import { GrafanaDashboard } from '@/components/analytics/GrafanaDashboard';
import { AdvancedMonitoring } from '@/components/analytics/AdvancedMonitoring';
import { BusinessReports } from '@/components/analytics/BusinessReports';
import { Shield, Activity, FileCheck, Bug, BarChart3, MessageSquare } from 'lucide-react';

const SecurityDashboard = () => {
  return (
    <div className="min-h-screen bg-[#121212]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#F6B800] mb-2">
            Dashboard Sécurité & Analytics
          </h1>
          <p className="text-gray-400">
            Surveillance sécurité, observabilité et analytics business en temps réel
          </p>
        </div>

        <Tabs defaultValue="monitoring" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-gray-800">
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
            <TabsTrigger value="alerts" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <MessageSquare className="w-4 h-4 mr-2" />
              Alertes
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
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

          <TabsContent value="alerts">
            <SlackAlerts />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Tabs defaultValue="grafana" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                <TabsTrigger value="grafana" className="text-gray-300 data-[state=active]:text-[#F6B800]">
                  Dashboard Grafana
                </TabsTrigger>
                <TabsTrigger value="advanced" className="text-gray-300 data-[state=active]:text-[#F6B800]">
                  Monitoring Avancé
                </TabsTrigger>
                <TabsTrigger value="business" className="text-gray-300 data-[state=active]:text-[#F6B800]">
                  Rapports Business
                </TabsTrigger>
              </TabsList>

              <TabsContent value="grafana">
                <GrafanaDashboard />
              </TabsContent>

              <TabsContent value="advanced">
                <AdvancedMonitoring />
              </TabsContent>

              <TabsContent value="business">
                <BusinessReports />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SecurityDashboard;
