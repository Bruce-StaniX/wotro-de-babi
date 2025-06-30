
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { RoleProtectedRoute } from '@/components/auth/RoleProtectedRoute';
import { UserManagement } from '@/components/admin/UserManagement';
import { RoleManagement } from '@/components/admin/RoleManagement';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const UserRoleManagement = () => {
  return (
    <RoleProtectedRoute allowedRoles={['super-admin']}>
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
        <Header />
        
        <div className="container mx-auto px-4 py-8">
          <Card className="bg-gray-800 border-gray-700 mb-6">
            <CardHeader>
              <CardTitle className="text-2xl text-[#F6B800]">
                Gestion des Utilisateurs et Rôles
              </CardTitle>
              <CardDescription className="text-gray-400">
                Interface d'administration pour gérer les utilisateurs et leurs rôles
              </CardDescription>
            </CardHeader>
          </Card>

          <Tabs defaultValue="users" className="space-y-4">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger 
                value="users" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                Gestion des Utilisateurs
              </TabsTrigger>
              <TabsTrigger 
                value="roles" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                Vue d'ensemble des Rôles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              <UserManagement />
            </TabsContent>

            <TabsContent value="roles" className="space-y-4">
              <RoleManagement />
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </RoleProtectedRoute>
  );
};

export default UserRoleManagement;
