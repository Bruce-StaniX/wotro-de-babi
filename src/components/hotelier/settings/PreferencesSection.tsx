
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';

interface PreferencesData {
  language: string;
  timezone: string;
  currency: string;
}

interface PreferencesSectionProps {
  settings: PreferencesData;
  onSettingChange: (key: string, value: string) => void;
}

const PreferencesSection: React.FC<PreferencesSectionProps> = ({ settings, onSettingChange }) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <Globe className="w-5 h-5" />
          Préférences
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Langue</Label>
          <Select value={settings.language} onValueChange={(value) => onSettingChange('language', value)}>
            <SelectTrigger className="bg-gray-700 border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="es">Español</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label>Fuseau horaire</Label>
          <Select value={settings.timezone} onValueChange={(value) => onSettingChange('timezone', value)}>
            <SelectTrigger className="bg-gray-700 border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Europe/Paris">Europe/Paris (GMT+1)</SelectItem>
              <SelectItem value="Africa/Abidjan">Africa/Abidjan (GMT+0)</SelectItem>
              <SelectItem value="Africa/Dakar">Africa/Dakar (GMT+0)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label>Devise</Label>
          <Select value={settings.currency} onValueChange={(value) => onSettingChange('currency', value)}>
            <SelectTrigger className="bg-gray-700 border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="XOF">Franc CFA (XOF)</SelectItem>
              <SelectItem value="EUR">Euro (EUR)</SelectItem>
              <SelectItem value="USD">Dollar US (USD)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};

export default PreferencesSection;
