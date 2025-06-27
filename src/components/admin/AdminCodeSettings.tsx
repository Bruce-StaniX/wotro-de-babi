
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Key, RefreshCw, Save, Eye, EyeOff } from 'lucide-react';
import { adminCodeService } from '@/services/adminCodeService';
import NumericKeyboard from './NumericKeyboard';

export const AdminCodeSettings = () => {
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [showCurrentCode, setShowCurrentCode] = useState(false);
  const [isChangingCode, setIsChangingCode] = useState(false);
  const { toast } = useToast();

  const hasCustomCode = adminCodeService.hasCustomCode();

  const handleShowCurrentCode = () => {
    if (!showCurrentCode) {
      setCurrentCode(adminCodeService.getCurrentCode());
    }
    setShowCurrentCode(!showCurrentCode);
  };

  const handleSaveNewCode = () => {
    if (newCode.length !== 6) {
      toast({
        title: "Code invalide",
        description: "Le code doit contenir exactement 6 chiffres",
        variant: "destructive",
      });
      return;
    }

    if (newCode !== confirmCode) {
      toast({
        title: "Codes différents",
        description: "Les deux codes saisis ne correspondent pas",
        variant: "destructive",
      });
      return;
    }

    if (adminCodeService.setCode(newCode)) {
      toast({
        title: "Code modifié",
        description: "Votre nouveau code d'accès a été enregistré avec succès",
      });
      setNewCode('');
      setConfirmCode('');
      setIsChangingCode(false);
      setShowCurrentCode(false);
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder le nouveau code",
        variant: "destructive",
      });
    }
  };

  const handleResetToDefault = () => {
    if (adminCodeService.resetToDefault()) {
      toast({
        title: "Code réinitialisé",
        description: "Le code d'accès a été remis au code de démonstration (123456)",
      });
      setCurrentCode('');
      setShowCurrentCode(false);
      setIsChangingCode(false);
      setNewCode('');
      setConfirmCode('');
    } else {
      toast({
        title: "Erreur",
        description: "Impossible de réinitialiser le code",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Key className="w-5 h-5 mr-2" />
            Code d'Accès Administrateur
          </CardTitle>
          <CardDescription className="text-gray-400">
            Gérez votre code d'accès personnel pour sécuriser l'administration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Statut du code actuel */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">Code actuel</p>
              <div className="flex items-center space-x-2">
                {hasCustomCode ? (
                  <Badge className="bg-green-600 text-white">Code personnalisé</Badge>
                ) : (
                  <Badge className="bg-yellow-600 text-black">Code de démonstration</Badge>
                )}
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleShowCurrentCode}
              className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
            >
              {showCurrentCode ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              {showCurrentCode ? 'Masquer' : 'Voir le code'}
            </Button>
          </div>

          {showCurrentCode && (
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-center text-2xl font-mono text-[#F6B800] tracking-wider">
                {currentCode}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => setIsChangingCode(true)}
              className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              <Key className="w-4 h-4 mr-2" />
              Modifier le code
            </Button>
            
            {hasCustomCode && (
              <Button
                onClick={handleResetToDefault}
                variant="outline"
                className="border-yellow-600 text-yellow-400 hover:bg-yellow-600 hover:text-black"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Réinitialiser au code de démonstration
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Interface de modification du code */}
      {isChangingCode && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800]">Définir un nouveau code</CardTitle>
            <CardDescription className="text-gray-400">
              Saisissez votre nouveau code d'accès à 6 chiffres
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-white mb-4">Nouveau code :</h4>
              <NumericKeyboard
                value={newCode}
                onChange={setNewCode}
                maxLength={6}
              />
            </div>

            {newCode.length === 6 && (
              <div>
                <h4 className="text-sm font-medium text-white mb-4">Confirmer le code :</h4>
                <NumericKeyboard
                  value={confirmCode}
                  onChange={setConfirmCode}
                  maxLength={6}
                />
              </div>
            )}

            {newCode.length === 6 && confirmCode.length === 6 && (
              <div className="flex space-x-4">
                <Button
                  onClick={handleSaveNewCode}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Enregistrer le nouveau code
                </Button>
                <Button
                  onClick={() => {
                    setIsChangingCode(false);
                    setNewCode('');
                    setConfirmCode('');
                  }}
                  variant="outline"
                  className="border-gray-600 text-gray-400 hover:bg-gray-600 hover:text-white"
                >
                  Annuler
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
