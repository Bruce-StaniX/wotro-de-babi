
import { supabase } from '@/integrations/supabase/client';
import { AppRole } from '@/types/auth';

export const setUserRole = async (userId: string, role: AppRole) => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .upsert({ 
        user_id: userId, 
        role: role,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id'
      });

    if (error) {
      console.error('Error setting user role:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error setting user role:', error);
    return { success: false, error: 'Une erreur inattendue s\'est produite' };
  }
};

export const getUserRole = async (userId: string): Promise<AppRole | null> => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching user role:', error);
      return null;
    }

    return data?.role as AppRole || null;
  } catch (error) {
    console.error('Error fetching user role:', error);
    return null;
  }
};

export const getAllUsers = async () => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('*');

    if (error) {
      console.error('Error fetching users:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: 'Une erreur inattendue s\'est produite' };
  }
};
