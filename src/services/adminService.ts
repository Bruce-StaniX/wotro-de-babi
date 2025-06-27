
import { supabase } from '@/integrations/supabase/client';
import { AppRole } from '@/types/auth';

export interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  role: AppRole;
}

export const adminService = {
  // Récupérer tous les utilisateurs avec leurs rôles
  async getAllUsers(): Promise<AdminUser[]> {
    // First get all profiles
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (profilesError) throw profilesError;

    // Then get all user roles
    const { data: userRoles, error: rolesError } = await supabase
      .from('user_roles')
      .select('user_id, role');

    if (rolesError) throw rolesError;

    // Combine the data
    return profiles?.map(profile => {
      const userRole = userRoles?.find(role => role.user_id === profile.user_id);
      return {
        ...profile,
        role: userRole?.role as AppRole || 'client'
      };
    }) || [];
  },

  // Mettre à jour le rôle d'un utilisateur
  async updateUserRole(userId: string, role: AppRole) {
    const { error } = await supabase
      .from('user_roles')
      .update({ 
        role, 
        updated_at: new Date().toISOString() 
      })
      .eq('user_id', userId);

    if (error) throw error;
  },

  // Supprimer un utilisateur
  async deleteUser(userId: string) {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;
  },

  // Obtenir les statistiques d'administration
  async getAdminStats() {
    const [
      { data: userRoles },
      { data: profiles },
      { data: payments }
    ] = await Promise.all([
      supabase.from('user_roles').select('role'),
      supabase.from('profiles').select('id'),
      supabase.from('payment_transactions').select('amount, status')
    ]);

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
      roleStats,
    };
  },
};
