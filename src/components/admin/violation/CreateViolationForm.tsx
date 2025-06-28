
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ContractViolation, CreateViolationData } from '@/types/subscription';

interface CreateViolationFormProps {
  violation: CreateViolationData;
  onViolationChange: (violation: CreateViolationData) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

const CreateViolationForm = ({
  violation,
  onViolationChange,
  onSubmit,
  onCancel
}: CreateViolationFormProps) => {
  const updateViolation = (field: keyof CreateViolationData, value: any) => {
    onViolationChange({ ...violation, [field]: value });
  };

  const isFormValid = violation.establishment_id && violation.description;

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-gray-300">ID Établissement</Label>
        <Input
          value={violation.establishment_id}
          onChange={(e) => updateViolation('establishment_id', e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="ID de l'établissement"
        />
      </div>
      
      <div>
        <Label className="text-gray-300">Type de violation</Label>
        <Select 
          value={violation.violation_type} 
          onValueChange={(value) => updateViolation('violation_type', value as ContractViolation['violation_type'])}
        >
          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            <SelectItem value="non_payment" className="text-white">Non-paiement</SelectItem>
            <SelectItem value="content_violation" className="text-white">Violation de contenu</SelectItem>
            <SelectItem value="terms_breach" className="text-white">Violation des conditions</SelectItem>
            <SelectItem value="fraud" className="text-white">Fraude</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label className="text-gray-300">Gravité</Label>
        <Select 
          value={violation.severity} 
          onValueChange={(value) => updateViolation('severity', value as ContractViolation['severity'])}
        >
          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            <SelectItem value="low" className="text-white">Faible</SelectItem>
            <SelectItem value="medium" className="text-white">Moyenne</SelectItem>
            <SelectItem value="high" className="text-white">Élevée</SelectItem>
            <SelectItem value="critical" className="text-white">Critique</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label className="text-gray-300">Description</Label>
        <Textarea
          value={violation.description}
          onChange={(e) => updateViolation('description', e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="Décrivez la violation en détail..."
          rows={4}
        />
      </div>
      
      <div className="flex justify-end space-x-2 pt-4">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-gray-600 text-gray-300"
        >
          Annuler
        </Button>
        <Button
          onClick={onSubmit}
          className="bg-red-600 hover:bg-red-700 text-white"
          disabled={!isFormValid}
        >
          Enregistrer
        </Button>
      </div>
    </div>
  );
};

export default CreateViolationForm;
