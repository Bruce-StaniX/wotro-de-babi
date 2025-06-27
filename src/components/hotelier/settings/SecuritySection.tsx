
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Shield, Lock } from 'lucide-react';

interface SecurityData {
  twoFactorAuth: boolean;
  loginAlerts: boolean;
}

interface SecuritySectionProps {
  settings: SecurityData;
  onSettingChange: (key: string, value: boolean) => void;
}

const SecuritySection: React.FC<SecuritySectionProps> = ({ settings, onSettingChange }) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <Shield className="w-5 h-5" />
          Sécurité
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Authentification à deux facteurs</Label>
            <p className="text-sm text-gray-400">Sécurité renforcée pour votre compte</p>
          </div>
          <Switch
            checked={settings.twoFactorAuth}
            onCheckedChange={(checked) => onSettingChange('twoFactorAuth', checked)}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <Label>Alertes de connexion</Label>
            <p className="text-sm text-gray-400">Être notifié des nouvelles connexions</p>
          </div>
          <Switch
            checked={settings.loginAlerts}
            onCheckedChange={(checked) => onSettingChange('loginAlerts', checked)}
          />
        </div>
        
        <Button variant="outline" className="w-full border-[#F6B800] text-[#F6B800]">
          <Lock className="w-4 h-4 mr-2" />
          Changer le mot de passe
        </Button>
      </CardContent>
    </Card>
  );
};

export default SecuritySection;
