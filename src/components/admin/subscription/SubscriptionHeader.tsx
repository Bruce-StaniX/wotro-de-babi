
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface SubscriptionHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isCreateDialogOpen: boolean;
  onCreateDialogChange: (open: boolean) => void;
  children: React.ReactNode;
}

const SubscriptionHeader = ({
  searchTerm,
  onSearchChange,
  isCreateDialogOpen,
  onCreateDialogChange,
  children
}: SubscriptionHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-[#F6B800] text-lg font-semibold">Gestion des Abonnements</h3>
        <p className="text-gray-400">Suivez et gérez les abonnements des établissements</p>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Search className="w-4 h-4 text-gray-400" />
          <Input
            placeholder="Rechercher par établissement..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-gray-700 border-gray-600 text-white w-64"
          />
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={onCreateDialogChange}>
          <DialogTrigger asChild>
            <Button className="bg-[#F6B800] text-black hover:bg-yellow-500">
              <Plus className="w-4 h-4 mr-2" />
              Nouvel Abonnement
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Créer un Nouvel Abonnement</DialogTitle>
              <DialogDescription className="text-gray-400">
                Créez un abonnement pour un établissement
              </DialogDescription>
            </DialogHeader>
            {children}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default SubscriptionHeader;
