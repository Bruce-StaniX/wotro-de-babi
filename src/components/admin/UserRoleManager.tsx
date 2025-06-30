
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AppRole } from '@/types/auth';
import { UserPlus, Search } from 'lucide-react';

const roleLabels: Record<AppRole, string> = {
  'super-admin': 'Super Administrateur',
  'hotelier': 'Hôtelier',
  'client': 'Client',
  'support': 'Support',
  'advertiser': 'Annonceur',
};

export const UserRoleManager = () => {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<AppRole>('client');
  const [searchEmail, setSearchEmail] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const assignRoleMutation = useMutation({
    mutationFn: async ({ email, role }: { email: string; role: AppRole }) => {
      console.log('Assigning role:', role, 'to email:', email);
      
      // D'abord, trouver l'utilisateur par email dans la table profiles
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('user_id')
        .eq('email', email)
        .single();

      if (profileError || !profile) {
        throw new Error('Utilisateur non trouvé avec cet email');
      }

      // Ensuite, assigner ou mettre à jour le rôle
      const { error: roleError } = await supabase
        .from('user_roles')
        .upsert({
          user_id: profile.user_id,
          role: role,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id'
        });

      if (roleError) {
        throw roleError;
      }

      return { user_id: profile.user_id, role };
    },
    onSuccess: () => {
      toast({
        title: "Rôle assigné",
        description: `Le rôle ${roleLabels[selectedRole]} a été assigné avec succès.`,
      });
      setEmail('');
      setSelectedRole('client');
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.message || "Impossible d'assigner le rôle.",
        variant: "destructive",
      });
    },
  });

  const searchUserMutation = useMutation({
    mutationFn: async (email: string) => {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select(`
          user_id,
          email,
          full_name
        `)
        .eq('email', email)
        .single();

      if (error || !profile) {
        throw new Error('Utilisateur non trouvé');
      }

      // Récupérer le rôle actuel
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', profile.user_id)
        .single();

      return {
        ...profile,
        current_role: roleData?.role || 'client'
      };
    },
    onError: (error: any) => {
      toast({
        title: "Utilisateur non trouvé",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAssignRole = () => {
    if (!email.trim()) {
      toast({
        title: "Email requis",
        description: "Veuillez saisir un email.",
        variant: "destructive",
      });
      return;
    }

    assignRoleMutation.mutate({ email: email.trim(), role: selectedRole });
  };

  const handleSearchUser = () => {
    if (!searchEmail.trim()) {
      toast({
        title: "Email requis",
        description: "Veuillez saisir un email à rechercher.",
        variant: "destructive",
      });
      return;
    }

    searchUserMutation.mutate(searchEmail.trim());
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Assigner un Rôle</CardTitle>
          <CardDescription className="text-gray-400">
            Attribuer ou modifier le rôle d'un utilisateur
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Email de l'utilisateur
              </label>
              <Input
                type="email"
                placeholder="utilisateur@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-300 mb-2 block">
                Rôle à assigner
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
            <div className="flex items-end">
              <Button
                onClick={handleAssignRole}
                disabled={assignRoleMutation.isPending}
                className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black w-full"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                {assignRoleMutation.isPending ? 'Attribution...' : 'Assigner le Rôle'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Rechercher un Utilisateur</CardTitle>
          <CardDescription className="text-gray-400">
            Vérifier le rôle actuel d'un utilisateur
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-4">
            <Input
              type="email"
              placeholder="Rechercher par email..."
              value={searchEmail}
              onChange={(e) => setSearchEmail(e.target.value)}
              className="bg-gray-700 border-gray-600 text-white flex-1"
            />
            <Button
              onClick={handleSearchUser}
              disabled={searchUserMutation.isPending}
              variant="outline"
              className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
            >
              <Search className="w-4 h-4 mr-2" />
              Rechercher
            </Button>
          </div>

          {searchUserMutation.data && (
            <div className="p-4 bg-gray-700 rounded-lg">
              <h4 className="text-white font-medium mb-2">Informations utilisateur :</h4>
              <div className="space-y-1 text-sm">
                <p className="text-gray-300">
                  <span className="font-medium">Email :</span> {searchUserMutation.data.email}
                </p>
                <p className="text-gray-300">
                  <span className="font-medium">Nom :</span> {searchUserMutation.data.full_name || 'Non renseigné'}
                </p>
                <p className="text-gray-300">
                  <span className="font-medium">Rôle actuel :</span> 
                  <span className="text-[#F6B800] ml-2">
                    {roleLabels[searchUserMutation.data.current_role as AppRole]}
                  </span>
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
