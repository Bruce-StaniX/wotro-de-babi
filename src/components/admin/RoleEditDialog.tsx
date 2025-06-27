
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AppRole } from '@/types/auth';

interface UserWithRole {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  role: AppRole;
}

interface RoleEditDialogProps {
  user: UserWithRole | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const roleLabels: Record<AppRole, string> = {
  'super-admin': 'Super Administrateur',
  'hotelier': 'Hôtelier',
  'client': 'Client',
  'support': 'Support',
  'advertiser': 'Annonceur',
};

export const RoleEditDialog = ({ user, open, onOpenChange, onSuccess }: RoleEditDialogProps) => {
  const [selectedRole, setSelectedRole] = useState<AppRole>('client');
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      setSelectedRole(user.role);
    }
  }, [user]);

  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: AppRole }) => {
      const { error } = await supabase
        .from('user_roles')
        .update({ role, updated_at: new Date().toISOString() })
        .eq('user_id', userId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Rôle mis à jour",
        description: "Le rôle de l'utilisateur a été modifié avec succès.",
      });
      onSuccess();
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de modifier le rôle de l'utilisateur.",
        variant: "destructive",
      });
      console.error('Error updating role:', error);
    },
  });

  const handleSave = () => {
    if (!user) return;
    
    updateRoleMutation.mutate({
      userId: user.user_id,
      role: selectedRole,
    });
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-800 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800]">
            Modifier le rôle de {user.email}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Sélectionnez le nouveau rôle pour cet utilisateur.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">
              Rôle actuel: <span className="text-[#F6B800]">{roleLabels[user.role]}</span>
            </label>
            <Select value={selectedRole} onValueChange={(value: AppRole) => setSelectedRole(value)}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-700 border-gray-600">
                {Object.entries(roleLabels).map(([role, label]) => (
                  <SelectItem key={role} value={role} className="text-white">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-gray-600 text-gray-300"
            >
              Annuler
            </Button>
            <Button
              onClick={handleSave}
              disabled={updateRoleMutation.isPending || selectedRole === user.role}
              className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {updateRoleMutation.isPending ? 'Sauvegarde...' : 'Sauvegarder'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
