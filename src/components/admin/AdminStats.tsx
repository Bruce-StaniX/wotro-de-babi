
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Users, Hotel, MessageSquare, TrendingUp } from 'lucide-react';

export const AdminStats = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      // Get user counts by role
      const { data: userRoles } = await supabase
        .from('user_roles')
        .select('role');

      const { data: profiles } = await supabase
        .from('profiles')
        .select('id');

      const { data: payments } = await supabase
        .from('payment_transactions')
        .select('amount, status');

      const roleStats = userRoles?.reduce((acc, { role }) => {
        acc[role] = (acc[role] || 0) + 1;
        return acc;
      }, {} as Record<string, number>) || {};

      const totalRevenue = payments
        ?.filter(p => p.status === 'completed')
        ?.reduce((sum, p) => sum + Number(p.amount), 0) || 0;

      return {
        totalUsers: profiles?.length || 0,
        clients: roleStats.client || 0,
        hoteliers: roleStats.hotelier || 0,
        advertisers: roleStats.advertiser || 0,
        support: roleStats.support || 0,
        totalRevenue,
        pendingPayments: payments?.filter(p => p.status === 'pending').length || 0,
      };
    },
  });

  if (isLoading) {
    return <div className="text-[#F6B800]">Chargement des statistiques...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-300">
            Utilisateurs Total
          </CardTitle>
          <Users className="h-4 w-4 text-[#F6B800]" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">{stats?.totalUsers}</div>
          <p className="text-xs text-gray-400">
            Clients: {stats?.clients} • Hôteliers: {stats?.hoteliers}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-300">
            Hôteliers
          </CardTitle>
          <Hotel className="h-4 w-4 text-[#F6B800]" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">{stats?.hoteliers}</div>
          <p className="text-xs text-gray-400">
            Actifs sur la plateforme
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-300">
            Revenus
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-[#F6B800]" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">
            {stats?.totalRevenue?.toLocaleString()} FCFA
          </div>
          <p className="text-xs text-gray-400">
            {stats?.pendingPayments} paiements en attente
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-300">
            Support
          </CardTitle>
          <MessageSquare className="h-4 w-4 text-[#F6B800]" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">{stats?.support}</div>
          <p className="text-xs text-gray-400">
            Agents de support actifs
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
