
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { hotelierCodeService } from '@/services/hotelierCodeService';

interface CodeChangeFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const CodeChangeForm: React.FC<CodeChangeFormProps> = ({ onSuccess, onCancel }) => {
  const { toast } = useToast();
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [showCurrentCode, setShowCurrentCode] = useState(false);
  const [showNewCode, setShowNewCode] = useState(false);

  const handleChangeCode = () => {
    // Vérifier le code actuel
    if (!hotelierCodeService.isValidCode(currentCode)) {
      toast({
        title: "Code actuel incorrect",
        description: "Le code actuel saisi n'est pas valide",
        variant: "destructive",
      });
      return;
    }

    // Vérifier que les nouveaux codes correspondent
    if (newCode !== confirmCode) {
      toast({
        title: "Codes non identiques",
        description: "Les nouveaux codes saisis ne correspondent pas",
        variant: "destructive",
      });
      return;
    }

    // Valider le format du nouveau code
    if (newCode.length !== 6 || !/^\d{6}$/.test(newCode)) {
      toast({
        title: "Format incorrect",
        description: "Le nouveau code doit contenir exactement 6 chiffres",
        variant: "destructive",
      });
      return;
    }

    // Vérifier que le nouveau code est différent de l'actuel
    if (newCode === currentCode) {
      toast({
        title: "Code identique",
        description: "Le nouveau code doit être différent du code actuel",
        variant: "destructive",
      });
      return;
    }

    // Sauvegarder le nouveau code
    if (hotelierCodeService.setCode(newCode)) {
      toast({
        title: "Code modifié avec succès",
        description: "Votre code d'accès a été mis à jour",
      });
      
      // Réinitialiser les champs et notifier le parent
      setCurrentCode('');
      setNewCode('');
      setConfirmCode('');
      onSuccess();
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de modifier le code d'accès",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    setCurrentCode('');
    setNewCode('');
    setConfirmCode('');
    onCancel();
  };

  return (
    <div className="space-y-4">
      {/* Code actuel */}
      <div>
        <Label htmlFor="currentCode">Code actuel</Label>
        <div className="relative">
          <Input
            id="currentCode"
            type={showCurrentCode ? "text" : "password"}
            value={currentCode}
            onChange={(e) => setCurrentCode(e.target.value)}
            placeholder="Saisissez votre code actuel"
            maxLength={6}
            className="bg-gray-700 border-gray-600 pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowCurrentCode(!showCurrentCode)}
          >
            {showCurrentCode ? (
              <EyeOff className="h-4 w-4 text-gray-400" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400" />
            )}
          </Button>
        </div>
      </div>

      {/* Nouveau code */}
      <div>
        <Label htmlFor="newCode">Nouveau code (6 chiffres)</Label>
        <div className="relative">
          <Input
            id="newCode"
            type={showNewCode ? "text" : "password"}
            value={newCode}
            onChange={(e) => setNewCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Nouveau code à 6 chiffres"
            maxLength={6}
            className="bg-gray-700 border-gray-600 pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowNewCode(!showNewCode)}
          >
            {showNewCode ? (
              <EyeOff className="h-4 w-4 text-gray-400" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400" />
            )}
          </Button>
        </div>
      </div>

      {/* Confirmation */}
      <div>
        <Label htmlFor="confirmCode">Confirmer le nouveau code</Label>
        <Input
          id="confirmCode"
          type="password"
          value={confirmCode}
          onChange={(e) => setConfirmCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="Confirmez le nouveau code"
          maxLength={6}
          className="bg-gray-700 border-gray-600"
        />
      </div>

      {/* Indicateur de correspondance */}
      {newCode && confirmCode && (
        <div className="flex items-center gap-2 text-sm">
          {newCode === confirmCode ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-green-400">Les codes correspondent</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <span className="text-red-400">Les codes ne correspondent pas</span>
            </>
          )}
        </div>
      )}

      {/* Boutons d'action */}
      <div className="flex gap-3">
        <Button
          onClick={handleChangeCode}
          disabled={!currentCode || !newCode || !confirmCode || newCode !== confirmCode}
          className="flex-1 bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Confirmer
        </Button>
        <Button
          onClick={handleCancel}
          variant="outline"
          className="flex-1 border-gray-600"
        >
          Annuler
        </Button>
      </div>
    </div>
  );
};

export default CodeChangeForm;
