
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddPaymentMethodDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentMethodAdded: (paymentMethod: any) => void;
}

const AddPaymentMethodDialog = ({ open, onOpenChange, onPaymentMethodAdded }: AddPaymentMethodDialogProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardholderName: '',
    cardBrand: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return { value: month.toString().padStart(2, '0'), label: month.toString().padStart(2, '0') };
  });

  const detectCardBrand = (cardNumber: string) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (cleaned.startsWith('4')) return 'Visa';
    if (cleaned.startsWith('5') || cleaned.startsWith('2')) return 'Mastercard';
    if (cleaned.startsWith('3')) return 'American Express';
    return 'Unknown';
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(' ') : cleaned;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 13) {
      newErrors.cardNumber = 'Numéro de carte invalide';
    }

    if (!formData.expiryMonth) {
      newErrors.expiryMonth = 'Mois d\'expiration requis';
    }

    if (!formData.expiryYear) {
      newErrors.expiryYear = 'Année d\'expiration requise';
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      newErrors.cvv = 'CVV invalide';
    }

    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = 'Nom du titulaire requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    let processedValue = value;

    if (field === 'cardNumber') {
      processedValue = formatCardNumber(value);
      const brand = detectCardBrand(value);
      setFormData(prev => ({ ...prev, cardBrand: brand }));
    } else if (field === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4);
    } else if (field === 'cardholderName') {
      processedValue = value.toUpperCase();
    }

    setFormData(prev => ({ ...prev, [field]: processedValue }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simuler l'ajout du moyen de paiement
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newPaymentMethod = {
        id: Date.now(),
        type: 'card',
        brand: formData.cardBrand,
        last4: formData.cardNumber.slice(-4),
        expiry: `${formData.expiryMonth}/${formData.expiryYear.slice(-2)}`,
        isDefault: false,
        cardholderName: formData.cardholderName
      };

      onPaymentMethodAdded(newPaymentMethod);
      
      toast({
        title: "Moyen de paiement ajouté",
        description: "Votre carte a été ajoutée avec succès",
      });

      // Reset form
      setFormData({
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: '',
        cardholderName: '',
        cardBrand: ''
      });
      
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le moyen de paiement",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800] flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Ajouter un moyen de paiement
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Ajoutez une nouvelle carte de paiement pour vos factures
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardholderName" className="text-gray-300">
              Nom du titulaire
            </Label>
            <Input
              id="cardholderName"
              value={formData.cardholderName}
              onChange={(e) => handleInputChange('cardholderName', e.target.value)}
              className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
              placeholder="NOM PRÉNOM"
            />
            {errors.cardholderName && (
              <p className="text-red-400 text-sm">{errors.cardholderName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardNumber" className="text-gray-300">
              Numéro de carte
            </Label>
            <div className="relative">
              <Input
                id="cardNumber"
                value={formData.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0] pr-20"
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
              {formData.cardBrand && formData.cardBrand !== 'Unknown' && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-xs text-gray-400">{formData.cardBrand}</span>
                </div>
              )}
            </div>
            {errors.cardNumber && (
              <p className="text-red-400 text-sm">{errors.cardNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryMonth" className="text-gray-300">
                Mois
              </Label>
              <Select value={formData.expiryMonth} onValueChange={(value) => handleInputChange('expiryMonth', value)}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                  <SelectValue placeholder="MM" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.expiryMonth && (
                <p className="text-red-400 text-sm">{errors.expiryMonth}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiryYear" className="text-gray-300">
                Année
              </Label>
              <Select value={formData.expiryYear} onValueChange={(value) => handleInputChange('expiryYear', value)}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                  <SelectValue placeholder="YYYY" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.expiryYear && (
                <p className="text-red-400 text-sm">{errors.expiryYear}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cvv" className="text-gray-300">
                CVV
              </Label>
              <Input
                id="cvv"
                type="password"
                value={formData.cvv}
                onChange={(e) => handleInputChange('cvv', e.target.value)}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                placeholder="123"
                maxLength={4}
              />
              {errors.cvv && (
                <p className="text-red-400 text-sm">{errors.cvv}</p>
              )}
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
            <div className="flex items-start">
              <Shield className="w-4 h-4 text-blue-400 mr-2 mt-0.5" />
              <div className="text-sm">
                <p className="text-blue-400 font-medium">Sécurité</p>
                <p className="text-blue-300">
                  Vos informations de paiement sont chiffrées et sécurisées
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="border-gray-600 text-gray-300"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black mr-2"></div>
                  Ajout en cours...
                </div>
              ) : (
                'Ajouter la carte'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPaymentMethodDialog;
