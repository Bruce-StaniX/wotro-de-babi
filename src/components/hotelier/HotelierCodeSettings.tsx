
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Lock, Key } from 'lucide-react';
import { hotelierCodeService } from '@/services/hotelierCodeService';
import CodeStatusCard from './code-settings/CodeStatusCard';
import SecurityAlert from './code-settings/SecurityAlert';
import CodeChangeForm from './code-settings/CodeChangeForm';
import ResetInfo from './code-settings/ResetInfo';

const HotelierCodeSettings = () => {
  const [isChanging, setIsChanging] = useState(false);
  const hasCustomCode = hotelierCodeService.hasCustomCode();

  const handleSuccess = () => {
    setIsChanging(false);
  };

  const handleCancel = () => {
    setIsChanging(false);
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <Key className="w-5 h-5" />
          Code d'accès hôtelier
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* État actuel */}
        <CodeStatusCard hasCustomCode={hasCustomCode} />

        {/* Alerte de sécurité */}
        <SecurityAlert />

        <Separator />

        {/* Modification du code */}
        {!isChanging ? (
          <div className="space-y-4">
            <Button
              onClick={() => setIsChanging(true)}
              className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            >
              <Lock className="w-4 h-4 mr-2" />
              Modifier le code d'accès
            </Button>
            
            <ResetInfo hasCustomCode={hasCustomCode} />
          </div>
        ) : (
          <CodeChangeForm onSuccess={handleSuccess} onCancel={handleCancel} />
        )}
      </CardContent>
    </Card>
  );
};

export default HotelierCodeSettings;
