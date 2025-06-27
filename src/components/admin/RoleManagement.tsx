
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Users, Shield, Hotel, MessageSquare, Megaphone } from 'lucide-react';
import { AppRole } from '@/types/auth';

export const RoleManagement = () => {
  const { data: roleStats, isLoading } = useQuery({
    queryKey: ['role-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role');

      if (error) throw error;

      const stats = data?.reduce((acc, { role }) => {
        acc[role as AppRole] = (acc[role as AppRole] || 0) + 1;
        return acc;
      }, {} as Record<AppRole, number>) || {};

      return stats;
    },
  });

  const roleConfigs = [
    {
      role: 'super-admin' as AppRole,
      label: 'Super Administrateur',
      description: 'Accès complet à toutes les fonctionnalités de la plateforme',
      icon: Shield,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
    },
    {
      role: 'hotelier' as AppRole,
      label: 'Hôtelier',
      description: 'Gestion des établissements et des réservations',
      icon: Hotel,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
    },
    {
      role: 'client' as AppRole,
      label: 'Client',
      description: 'Utilisateurs standards de la plateforme',
      icon: Users,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
    },
    {
      role: 'support' as AppRole,
      label: 'Support',
      description: 'Assistance et support client',
      icon: MessageSquare,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20',
    },
    {
      role: 'advertiser' as AppRole,
      label: 'Annonceur',
      description: 'Gestion des campagnes publicitaires',
      icon: Megaphone,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
    },
  ];

  if (isLoading) {
    return <div className="text-[#F6B800]">Chargement des rôles...</div>;
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Gestion des Rôles</CardTitle>
          <CardDescription className="text-gray-400">
            Vue d'ensemble des rôles et permissions sur la plateforme
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roleConfigs.map(({ role, label, description, icon: Icon, color, bgColor, borderColor }) => (
          <Card key={role} className={`bg-gray-800 border-gray-700 ${borderColor}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${bgColor}`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <Badge variant="outline" className="text-white border-gray-600">
                  {roleStats?.[role] || 0} utilisateurs
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="text-lg font-semibold text-white mb-2">{label}</h3>
              <p className="text-sm text-gray-400">{description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Permissions par Rôle</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-white font-medium">Super Administrateur</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Gestion complète des utilisateurs</li>
                  <li>• Attribution et modification des rôles</li>
                  <li>• Accès aux statistiques globales</li>
                  <li>• Configuration système</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-medium">Hôtelier</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Gestion des établissements</li>
                  <li>• Traitement des réservations</li>
                  <li>• Messagerie avec les clients</li>
                  <li>• Statistiques des performances</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-medium">Support</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Assistance aux utilisateurs</li>
                  <li>• Résolution des problèmes</li>
                  <li>• Accès aux tickets de support</li>
                  <li>• Modération du contenu</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-medium">Annonceur</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Création de campagnes publicitaires</li>
                  <li>• Gestion du budget publicitaire</li>
                  <li>• Statistiques des campagnes</li>
                  <li>• Ciblage des audiences</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
