
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AdminProtection } from '@/components/auth/AdminProtection';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { AdminStats } from '@/components/admin/AdminStats';
import { UserRoleManager } from '@/components/admin/UserRoleManager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SuperAdminDashboard = () => {
  return (
    <AdminProtection>
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
        <Header />
        
        <div className="container mx-auto px-4 py-8">
          <Tabs defaultValue="dashboard" className="space-y-4">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger 
                value="dashboard" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                Tableau de Bord
              </TabsTrigger>
              <TabsTrigger 
                value="stats" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                Statistiques
              </TabsTrigger>
              <TabsTrigger 
                value="roles" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                Gestion Rapide des Rôles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-4">
              <AdminDashboard />
            </TabsContent>

            <TabsContent value="stats" className="space-y-4">
              <AdminStats />
            </TabsContent>

            <TabsContent value="roles" className="space-y-4">
              <UserRoleManager />
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </AdminProtection>
  );
};

export default SuperAdminDashboard;
