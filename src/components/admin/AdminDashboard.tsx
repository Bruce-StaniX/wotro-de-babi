
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Shield, Settings, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
  const navigate = useNavigate();

  const adminActions = [
    {
      title: "Gestion des Utilisateurs",
      description: "Gérer les utilisateurs et leurs rôles",
      icon: Users,
      action: () => navigate('/admin/users'),
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Gestion des Établissements",
      description: "Administration des établissements",
      icon: Database,
      action: () => navigate('/establishment-admin'),
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Paramètres Système",
      description: "Configuration générale du système",
      icon: Settings,
      action: () => navigate('/admin/settings'),
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-[#F6B800] flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            Tableau de Bord Administrateur
          </CardTitle>
          <CardDescription className="text-gray-400">
            Interface d'administration principale pour gérer la plateforme
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminActions.map((action, index) => (
          <Card key={index} className="bg-gray-800 border-gray-700 hover:border-[#F6B800] transition-colors cursor-pointer">
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg ${action.bgColor} flex items-center justify-center mb-4`}>
                <action.icon className={`w-6 h-6 ${action.color}`} />
              </div>
              <CardTitle className="text-lg text-white">{action.title}</CardTitle>
              <CardDescription className="text-gray-400">
                {action.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={action.action}
                className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
              >
                Accéder
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
