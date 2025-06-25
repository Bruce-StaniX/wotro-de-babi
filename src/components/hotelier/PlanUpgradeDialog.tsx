
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, CreditCard, Crown, Check } from 'lucide-react';

interface PlanUpgradeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
  planName: string;
  price: number;
  isDowngrade?: boolean;
}

const PlanUpgradeDialog: React.FC<PlanUpgradeDialogProps> = ({
  isOpen,
  onClose,
  onUpgrade,
  planName,
  price,
  isDowngrade = false
}) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgrade = async () => {
    setIsProcessing(true);
    
    // Simulation du processus de paiement
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onUpgrade();
    setIsProcessing(false);
    onClose();
  };

  const features = planName === 'Premium' ? [
    'Établissements illimités',
    'Photos illimitées',
    'Statistiques avancées',
    'Support prioritaire',
    'Tarification dynamique',
    'Messagerie illimitée',
    'Promotions avancées',
    'Rapports détaillés'
  ] : [
    '1 établissement seulement',
    'Photos limitées (3)',
    'Statistiques de base',
    'Support email standard'
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-gray-800 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-[#F6B800] flex items-center">
            {planName === 'Premium' ? (
              <Crown className="w-5 h-5 mr-2" />
            ) : (
              <CreditCard className="w-5 h-5 mr-2" />
            )}
            {isDowngrade ? 'Rétrograder vers' : 'Passer au'} Plan {planName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            {isDowngrade 
              ? `Vous êtes sur le point de rétrograder vers le plan ${planName}.`
              : `Vous êtes sur le point de passer au plan ${planName}.`
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#F6B800] mb-2">
              {price === 0 ? 'Gratuit' : `${price.toLocaleString()} FCFA`}
            </div>
            <p className="text-gray-400">
              {price === 0 ? 'Gratuit' : 'par mois'}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-[#FFF8F0]">Fonctionnalités incluses :</h4>
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-sm text-[#FFF8F0]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {!isDowngrade && price > 0 && (
            <div className="bg-gray-700/50 p-3 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CreditCard className="w-4 h-4 text-[#F6B800]" />
                <span className="text-sm font-medium text-[#FFF8F0]">Informations de facturation</span>
              </div>
              <p className="text-xs text-gray-400">
                Votre carte sera débitée immédiatement. Vous pouvez annuler à tout moment.
              </p>
            </div>
          )}

          {isDowngrade && (
            <div className="bg-yellow-900/20 border border-yellow-700 p-3 rounded-lg">
              <p className="text-sm text-yellow-200">
                ⚠️ Attention : Certaines fonctionnalités seront limitées après la rétrogradation.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isProcessing}
            className="border-gray-600 text-gray-300"
          >
            Annuler
          </Button>
          <Button
            onClick={handleUpgrade}
            disabled={isProcessing}
            className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Traitement...
              </>
            ) : (
              <>
                {isDowngrade ? 'Confirmer la rétrogradation' : 'Confirmer le passage'}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PlanUpgradeDialog;
