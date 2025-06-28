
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

interface ViolationHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  isCreateDialogOpen: boolean;
  onCreateDialogChange: (open: boolean) => void;
  children: React.ReactNode;
}

const ViolationHeader = ({
  searchTerm,
  onSearchChange,
  isCreateDialogOpen,
  onCreateDialogChange,
  children
}: ViolationHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-[#F6B800] text-lg font-semibold">Gestion des Violations de Contrat</h3>
        <p className="text-gray-400">Suivez et gérez les violations contractuelles</p>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Search className="w-4 h-4 text-gray-400" />
          <Input
            placeholder="Rechercher par établissement ou description..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-gray-700 border-gray-600 text-white"
          />
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={onCreateDialogChange}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 text-white hover:bg-red-700">
              <Plus className="w-4 h-4 mr-2" />
              Signaler une Violation
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Signaler une Violation de Contrat</DialogTitle>
              <DialogDescription className="text-gray-400">
                Enregistrez une nouvelle violation contractuelle
              </DialogDescription>
            </DialogHeader>
            {children}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ViolationHeader;
