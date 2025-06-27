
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
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        id,
        user_id,
        email,
        full_name,
        created_at,
        user_roles!user_roles_user_id_fkey(role)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data?.map(user => ({
      ...user,
      role: (user.user_roles as any[])[0]?.role as AppRole
    })) || [];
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
