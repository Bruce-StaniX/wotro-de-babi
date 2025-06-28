
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SubscriptionPlan, CreateSubscriptionData } from '@/types/subscription';

interface CreateSubscriptionFormProps {
  newSubscription: CreateSubscriptionData;
  onSubscriptionChange: (subscription: CreateSubscriptionData) => void;
  plans: SubscriptionPlan[];
  onSubmit: () => void;
  onCancel: () => void;
}

const CreateSubscriptionForm = ({
  newSubscription,
  onSubscriptionChange,
  plans,
  onSubmit,
  onCancel
}: CreateSubscriptionFormProps) => {
  const updateSubscription = (field: keyof CreateSubscriptionData, value: any) => {
    onSubscriptionChange({ ...newSubscription, [field]: value });
  };

  const isFormValid = newSubscription.establishment_id && newSubscription.plan_id && 
                     newSubscription.user_id && newSubscription.end_date;

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-gray-300">ID Établissement</Label>
        <Input
          value={newSubscription.establishment_id}
          onChange={(e) => updateSubscription('establishment_id', e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="ID de l'établissement"
        />
      </div>
      
      <div>
        <Label className="text-gray-300">Plan d'abonnement</Label>
        <Select 
          value={newSubscription.plan_id} 
          onValueChange={(value) => updateSubscription('plan_id', value)}
        >
          <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
            <SelectValue placeholder="Sélectionner un plan" />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            {plans.map((plan) => (
              <SelectItem key={plan.id} value={plan.id} className="text-white">
                {plan.name} - {plan.price} {plan.currency}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label className="text-gray-300">ID Utilisateur</Label>
        <Input
          value={newSubscription.user_id}
          onChange={(e) => updateSubscription('user_id', e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="ID de l'utilisateur"
        />
      </div>
      
      <div>
        <Label className="text-gray-300">Date de fin</Label>
        <Input
          type="datetime-local"
          value={newSubscription.end_date}
          onChange={(e) => updateSubscription('end_date', e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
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
          className="bg-[#F6B800] hover:bg-yellow-500 text-black"
          disabled={!isFormValid}
        >
          Créer
        </Button>
      </div>
    </div>
  );
};

export default CreateSubscriptionForm;
