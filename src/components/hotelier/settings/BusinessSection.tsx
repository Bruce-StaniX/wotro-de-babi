
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard } from 'lucide-react';

interface BusinessData {
  businessName: string;
  businessType: string;
  autoAcceptBookings: boolean;
  minimumNotice: string;
}

interface BusinessSectionProps {
  settings: BusinessData;
  onSettingChange: (key: string, value: any) => void;
}

const BusinessSection: React.FC<BusinessSectionProps> = ({ settings, onSettingChange }) => {
  return (
    <Card className="bg-gray-800 border-gray-700 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <CreditCard className="w-5 h-5" />
          Paramètres business
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="businessName">Nom de l'établissement</Label>
            <Input
              id="businessName"
              value={settings.businessName}
              onChange={(e) => onSettingChange('businessName', e.target.value)}
              className="bg-gray-700 border-gray-600"
            />
          </div>
          
          <div>
            <Label>Type d'établissement</Label>
            <Select value={settings.businessType} onValueChange={(value) => onSettingChange('businessType', value)}>
              <SelectTrigger className="bg-gray-700 border-gray-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hotel">Hôtel</SelectItem>
                <SelectItem value="motel">Motel</SelectItem>
                <SelectItem value="auberge">Auberge</SelectItem>
                <SelectItem value="pension">Pension</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <Label>Acceptation automatique des réservations</Label>
            <p className="text-sm text-gray-400">Les réservations sont acceptées automatiquement</p>
          </div>
          <Switch
            checked={settings.autoAcceptBookings}
            onCheckedChange={(checked) => onSettingChange('autoAcceptBookings', checked)}
          />
        </div>
        
        <div>
          <Label htmlFor="minimumNotice">Préavis minimum (heures)</Label>
          <Input
            id="minimumNotice"
            type="number"
            value={settings.minimumNotice}
            onChange={(e) => onSettingChange('minimumNotice', e.target.value)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessSection;
