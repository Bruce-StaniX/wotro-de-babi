
import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import { UserManagement } from '@/components/admin/UserManagement';
import { RoleManagement } from '@/components/admin/RoleManagement';
import { AdminStats } from '@/components/admin/AdminStats';
import { SystemSettings } from '@/components/admin/SystemSettings';
import LoadingSpinner from '@/components/LoadingSpinner';

const SuperAdminDashboard = () => {
  const { user, role, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user || role !== 'super-admin') {
    return <Navigate to="/403" replace />;
  }

  return (
    <div className="min-h-screen bg-[#121212]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#F6B800] mb-2">
            Dashboard Super Admin
          </h1>
          <p className="text-gray-400">
            Gestion complète de la plateforme Wotro de Babi
          </p>
        </div>

        <Tabs defaultValue="stats" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800">
            <TabsTrigger value="stats" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              Statistiques
            </TabsTrigger>
            <TabsTrigger value="users" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="roles" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              Rôles
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              Paramètres
            </TabsTrigger>
          </TabsList>

          <TabsContent value="stats">
            <AdminStats />
          </TabsContent>

          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          <TabsContent value="roles">
            <RoleManagement />
          </TabsContent>

          <TabsContent value="settings">
            <SystemSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
