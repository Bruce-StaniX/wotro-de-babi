
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Bell } from 'lucide-react';

interface NotificationData {
  emailNotifications: boolean;
  smsNotifications: boolean;
  bookingAlerts: boolean;
  reviewAlerts: boolean;
}

interface NotificationsSectionProps {
  settings: NotificationData;
  onSettingChange: (key: string, value: boolean) => void;
}

const NotificationsSection: React.FC<NotificationsSectionProps> = ({ settings, onSettingChange }) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-[#F6B800]">
          <Bell className="w-5 h-5" />
          Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Notifications par email</Label>
            <p className="text-sm text-gray-400">Recevoir les notifications par email</p>
          </div>
          <Switch
            checked={settings.emailNotifications}
            onCheckedChange={(checked) => onSettingChange('emailNotifications', checked)}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <Label>Notifications SMS</Label>
            <p className="text-sm text-gray-400">Recevoir les notifications par SMS</p>
          </div>
          <Switch
            checked={settings.smsNotifications}
            onCheckedChange={(checked) => onSettingChange('smsNotifications', checked)}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <Label>Alertes de réservation</Label>
            <p className="text-sm text-gray-400">Nouvelles réservations</p>
          </div>
          <Switch
            checked={settings.bookingAlerts}
            onCheckedChange={(checked) => onSettingChange('bookingAlerts', checked)}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <Label>Alertes d'avis</Label>
            <p className="text-sm text-gray-400">Nouveaux avis clients</p>
          </div>
          <Switch
            checked={settings.reviewAlerts}
            onCheckedChange={(checked) => onSettingChange('reviewAlerts', checked)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationsSection;
