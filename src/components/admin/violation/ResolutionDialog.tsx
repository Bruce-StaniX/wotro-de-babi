
import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ContractViolation } from '@/types/subscription';

interface ResolutionDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  violation: ContractViolation | null;
  resolutionData: {
    action_taken: string;
    status: ContractViolation['status'];
  };
  onResolutionDataChange: (data: { action_taken: string; status: ContractViolation['status'] }) => void;
  onSubmit: () => void;
}

const ResolutionDialog = ({
  isOpen,
  onOpenChange,
  violation,
  resolutionData,
  onResolutionDataChange,
  onSubmit
}: ResolutionDialogProps) => {
  const updateResolutionData = (field: string, value: any) => {
    onResolutionDataChange({ ...resolutionData, [field]: value });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-800 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800]">Résoudre la Violation</DialogTitle>
          <DialogDescription className="text-gray-400">
            Décrivez les actions prises pour résoudre cette violation
          </DialogDescription>
        </DialogHeader>
        {violation && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-700 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Détails de la violation</h4>
              <p className="text-gray-300 text-sm">{violation.description}</p>
            </div>
            
            <div>
              <Label className="text-gray-300">Nouveau statut</Label>
              <Select 
                value={resolutionData.status} 
                onValueChange={(value) => updateResolutionData('status', value as ContractViolation['status'])}
              >
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  <SelectItem value="investigating" className="text-white">En cours d'investigation</SelectItem>
                  <SelectItem value="resolved" className="text-white">Résolu</SelectItem>
                  <SelectItem value="escalated" className="text-white">Escaladé</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-gray-300">Actions prises</Label>
              <Textarea
                value={resolutionData.action_taken}
                onChange={(e) => updateResolutionData('action_taken', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="Décrivez les actions prises pour résoudre cette violation..."
                rows={4}
              />
            </div>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="border-gray-600 text-gray-300"
              >
                Annuler
              </Button>
              <Button
                onClick={onSubmit}
                className="bg-green-600 hover:bg-green-700 text-white"
                disabled={!resolutionData.action_taken}
              >
                Mettre à jour
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ResolutionDialog;
