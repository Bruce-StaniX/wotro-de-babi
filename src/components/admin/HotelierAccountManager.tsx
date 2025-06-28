import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Edit, Trash2, Search, Shield, Eye, EyeOff, Key } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';

interface HotelierAccount {
  id: string;
  email: string;
  hotelierID: string;
  loginTime: number;
  isActive: boolean;
  lastLogin: number;
  establishmentCount: number;
}

const HotelierAccountManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<HotelierAccount | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const { toast } = useToast();

  // Mock data - en production, cela viendrait d'une API
  const [hotelierAccounts, setHotelierAccounts] = useState<HotelierAccount[]>([
    {
      id: '1',
      email: 'hotel.manager1@example.com',
      hotelierID: 'hotelier_hotel_manager1',
      loginTime: Date.now() - 3600000,
      isActive: true,
      lastLogin: Date.now() - 3600000,
      establishmentCount: 3
    },
    {
      id: '2',
      email: 'manager2@hotelgroup.com',
      hotelierID: 'hotelier_manager2',
      loginTime: Date.now() - 7200000,
      isActive: true,
      lastLogin: Date.now() - 7200000,
      establishmentCount: 1
    },
    {
      id: '3',
      email: 'inactive.manager@test.com',
      hotelierID: 'hotelier_inactive_manager',
      loginTime: Date.now() - 86400000,
      isActive: false,
      lastLogin: Date.now() - 86400000,
      establishmentCount: 0
    }
  ]);

  const filteredAccounts = hotelierAccounts.filter(account =>
    account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.hotelierID.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleActive = (accountId: string) => {
    setHotelierAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, isActive: !account.isActive }
          : account
      )
    );
    
    const account = hotelierAccounts.find(a => a.id === accountId);
    toast({
      title: account?.isActive ? "Compte désactivé" : "Compte activé",
      description: `Le compte ${account?.email} a été ${account?.isActive ? 'désactivé' : 'activé'}.`,
    });
  };

  const handleDeleteAccount = (accountId: string) => {
    const account = hotelierAccounts.find(a => a.id === accountId);
    if (account) {
      setHotelierAccounts(prev => prev.filter(a => a.id !== accountId));
      toast({
        title: "Compte supprimé",
        description: `Le compte ${account.email} a été supprimé définitivement.`,
        variant: "destructive",
      });
    }
  };

  const handleResetPassword = (account: HotelierAccount) => {
    // Simulation de la génération d'un nouveau mot de passe temporaire
    const tempPassword = Math.random().toString(36).slice(-8).toUpperCase();
    
    toast({
      title: "Mot de passe réinitialisé",
      description: `Nouveau mot de passe temporaire envoyé à ${account.email}: ${tempPassword}`,
    });
  };

  const handleViewAccount = (account: HotelierAccount) => {
    setSelectedAccount(account);
    setIsViewDialogOpen(true);
  };

  const handleEditAccount = (account: HotelierAccount) => {
    setSelectedAccount(account);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Gestion des Comptes Hôteliers</CardTitle>
          <CardDescription className="text-gray-400">
            Gérez tous les comptes des responsables hôteliers
          </CardDescription>
          <div className="flex items-center space-x-2">
            <Search className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher par email ou ID hôtelier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-700 border-gray-600 text-white"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700">
                <TableHead className="text-gray-300">Email</TableHead>
                <TableHead className="text-gray-300">ID Hôtelier</TableHead>
                <TableHead className="text-gray-300">Statut</TableHead>
                <TableHead className="text-gray-300">Établissements</TableHead>
                <TableHead className="text-gray-300">Dernière connexion</TableHead>
                <TableHead className="text-gray-300">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAccounts.map((account) => (
                <TableRow key={account.id} className="border-gray-700">
                  <TableCell className="text-white">{account.email}</TableCell>
                  <TableCell className="text-gray-300 font-mono text-xs">
                    {account.hotelierID}
                  </TableCell>
                  <TableCell>
                    <Badge variant={account.isActive ? "default" : "secondary"}>
                      {account.isActive ? 'Actif' : 'Inactif'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {account.establishmentCount} établissement(s)
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {new Date(account.lastLogin).toLocaleString('fr-FR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewAccount(account)}
                        className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                        title="Voir les détails"
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditAccount(account)}
                        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                        title="Modifier le compte"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      
                      {/* Dialog de confirmation pour réinitialisation mot de passe */}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white"
                            title="Réinitialiser le mot de passe"
                          >
                            <Key className="w-3 h-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-gray-800 border-gray-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-[#F6B800]">Réinitialiser le mot de passe</AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-400">
                              Voulez-vous réinitialiser le mot de passe pour {account.email} ?
                              Un nouveau mot de passe temporaire sera généré et affiché.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-gray-600 text-gray-300">
                              Non
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleResetPassword(account)}
                              className="bg-orange-600 hover:bg-orange-700"
                            >
                              Oui
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleActive(account.id)}
                        className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                        title={account.isActive ? "Désactiver le compte" : "Activer le compte"}
                      >
                        {account.isActive ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                            title="Supprimer le compte"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-gray-800 border-gray-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-[#F6B800]">Confirmer la suppression</AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-400">
                              Êtes-vous sûr de vouloir supprimer le compte de {account.email} ? 
                              Cette action est irréversible et supprimera toutes les données associées.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-gray-600 text-gray-300">
                              Annuler
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleDeleteAccount(account.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Supprimer
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog de visualisation */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-[#F6B800]">Détails du Compte Hôtelier</DialogTitle>
            <DialogDescription className="text-gray-400">
              Informations détaillées du compte sélectionné
            </DialogDescription>
          </DialogHeader>
          {selectedAccount && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">Email</Label>
                  <p className="text-white">{selectedAccount.email}</p>
                </div>
                <div>
                  <Label className="text-gray-300">ID Hôtelier</Label>
                  <p className="text-white font-mono text-sm">{selectedAccount.hotelierID}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Statut</Label>
                  <Badge variant={selectedAccount.isActive ? "default" : "secondary"}>
                    {selectedAccount.isActive ? 'Actif' : 'Inactif'}
                  </Badge>
                </div>
                <div>
                  <Label className="text-gray-300">Établissements</Label>
                  <p className="text-white">{selectedAccount.establishmentCount}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Dernière connexion</Label>
                  <p className="text-white">{new Date(selectedAccount.lastLogin).toLocaleString('fr-FR')}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Temps de session</Label>
                  <p className="text-white">
                    {Math.floor((Date.now() - selectedAccount.loginTime) / 60000)} minutes
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog d'édition */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-[#F6B800]">Modifier le Compte Hôtelier</DialogTitle>
            <DialogDescription className="text-gray-400">
              Modifiez les informations du compte sélectionné
            </DialogDescription>
          </DialogHeader>
          {selectedAccount && (
            <div className="space-y-4">
              <div>
                <Label className="text-gray-300">Email</Label>
                <Input
                  defaultValue={selectedAccount.email}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-gray-300">ID Hôtelier</Label>
                <Input
                  defaultValue={selectedAccount.hotelierID}
                  className="bg-gray-700 border-gray-600 text-white font-mono"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                  className="border-gray-600 text-gray-300"
                >
                  Annuler
                </Button>
                <Button
                  onClick={() => {
                    toast({
                      title: "Compte mis à jour",
                      description: "Les modifications ont été enregistrées.",
                    });
                    setIsEditDialogOpen(false);
                  }}
                  className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
                >
                  Sauvegarder
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HotelierAccountManager;
