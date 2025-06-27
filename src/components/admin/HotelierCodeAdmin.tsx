
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import {
  Key,
  Shield,
  RotateCcw,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  User
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { hotelierCodeService } from '@/services/hotelierCodeService';

const HotelierCodeAdmin = () => {
  const { toast } = useToast();
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [showNewCode, setShowNewCode] = useState(false);
  const [isChanging, setIsChanging] = useState(false);

  const hasCustomCode = hotelierCodeService.hasCustomCode();
  const currentCode = hotelierCodeService.getCurrentCode();

  const handleSetCode = () => {
    // Vérifier que les codes correspondent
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

    // Sauvegarder le nouveau code
    if (hotelierCodeService.setCode(newCode)) {
      toast({
        title: "Code modifié avec succès",
        description: "Le code d'accès hôtelier a été mis à jour",
      });
      
      // Réinitialiser les champs
      setNewCode('');
      setConfirmCode('');
      setIsChanging(false);
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de modifier le code d'accès",
        variant: "destructive",
      });
    }
  };

  const handleResetToDefault = () => {
    if (hotelierCodeService.resetToDefault()) {
      toast({
        title: "Code réinitialisé",
        description: "Le code d'accès hôtelier a été réinitialisé au code par défaut (123456)",
      });
      setNewCode('');
      setConfirmCode('');
      setIsChanging(false);
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de réinitialiser le code d'accès",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <User className="w-5 h-5" />
          Gestion du code hôtelier
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* État actuel */}
        <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-sm font-medium text-[#FFF8F0]">Code actuel</p>
              <p className="text-xs text-gray-400">
                {hasCustomCode ? 'Code personnalisé' : 'Code par défaut'}
              </p>
              <p className="text-xs text-gray-500 font-mono">
                Code: {currentCode}
              </p>
            </div>
          </div>
          <Badge variant={hasCustomCode ? "default" : "secondary"}>
            {hasCustomCode ? "Personnalisé" : "Par défaut"}
          </Badge>
        </div>

        {/* Alerte admin */}
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            En tant qu'administrateur, vous pouvez modifier ou réinitialiser le code d'accès hôtelier.
            Les hôteliers ne peuvent que modifier leur code, pas le réinitialiser.
          </AlertDescription>
        </Alert>

        <Separator />

        {/* Actions d'administration */}
        {!isChanging ? (
          <div className="space-y-4">
            <Button
              onClick={() => setIsChanging(true)}
              className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            >
              <Key className="w-4 h-4 mr-2" />
              Définir un nouveau code
            </Button>

            <Button
              onClick={handleResetToDefault}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Réinitialiser au code par défaut (123456)
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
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
                onClick={handleSetCode}
                disabled={!newCode || !confirmCode || newCode !== confirmCode}
                className="flex-1 bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirmer
              </Button>
              <Button
                onClick={() => {
                  setIsChanging(false);
                  setNewCode('');
                  setConfirmCode('');
                }}
                variant="outline"
                className="flex-1 border-gray-600"
              >
                Annuler
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default HotelierCodeAdmin;
