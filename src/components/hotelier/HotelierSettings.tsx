import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Save
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import HotelierCodeSettings from './HotelierCodeSettings';

const HotelierSettings = () => {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    // Profil
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@hotel.com',
    phone: '+33 1 23 45 67 89',
    bio: 'Directeur d\'hôtel avec 15 ans d\'expérience dans l\'industrie hôtelière.',
    
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    bookingAlerts: true,
    reviewAlerts: true,
    promotionAlerts: false,
    
    // Confidentialité
    profileVisibility: 'public',
    showContactInfo: true,
    allowDirectMessages: true,
    
    // Préférences
    language: 'fr',
    timezone: 'Europe/Paris',
    currency: 'XOF',
    
    // Sécurité
    twoFactorAuth: false,
    loginAlerts: true,
    
    // Business
    businessName: 'Hôtel des Palmiers',
    businessType: 'hotel',
    autoAcceptBookings: false,
    minimumNotice: '2',
    
    // API
    apiEnabled: false,
    webhookUrl: ''
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // Ici, vous pourriez envoyer les paramètres à votre API
    toast({
      title: "Paramètres sauvegardés",
      description: "Vos paramètres ont été mis à jour avec succès.",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-[#F6B800] mb-2">Paramètres du compte</h2>
        <p className="text-gray-400">Gérez vos préférences et paramètres de compte</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Code d'accès sécurisé */}
        <div className="lg:col-span-2">
          <HotelierCodeSettings />
        </div>

        {/* Profil utilisateur */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#F6B800]">
              <User className="w-5 h-5" />
              Profil utilisateur
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  value={settings.firstName}
                  onChange={(e) => handleSettingChange('firstName', e.target.value)}
                  className="bg-gray-700 border-gray-600"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  value={settings.lastName}
                  onChange={(e) => handleSettingChange('lastName', e.target.value)}
                  className="bg-gray-700 border-gray-600"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={settings.email}
                onChange={(e) => handleSettingChange('email', e.target.value)}
                className="bg-gray-700 border-gray-600"
              />
            </div>
            
            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                value={settings.phone}
                onChange={(e) => handleSettingChange('phone', e.target.value)}
                className="bg-gray-700 border-gray-600"
              />
            </div>
            
            <div>
              <Label htmlFor="bio">Biographie</Label>
              <Textarea
                id="bio"
                value={settings.bio}
                onChange={(e) => handleSettingChange('bio', e.target.value)}
                className="bg-gray-700 border-gray-600"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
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
                onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Notifications SMS</Label>
                <p className="text-sm text-gray-400">Recevoir les notifications par SMS</p>
              </div>
              <Switch
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => handleSettingChange('smsNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Alertes de réservation</Label>
                <p className="text-sm text-gray-400">Nouvelles réservations</p>
              </div>
              <Switch
                checked={settings.bookingAlerts}
                onCheckedChange={(checked) => handleSettingChange('bookingAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Alertes d'avis</Label>
                <p className="text-sm text-gray-400">Nouveaux avis clients</p>
              </div>
              <Switch
                checked={settings.reviewAlerts}
                onCheckedChange={(checked) => handleSettingChange('reviewAlerts', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Sécurité */}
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
                onCheckedChange={(checked) => handleSettingChange('twoFactorAuth', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Alertes de connexion</Label>
                <p className="text-sm text-gray-400">Être notifié des nouvelles connexions</p>
              </div>
              <Switch
                checked={settings.loginAlerts}
                onCheckedChange={(checked) => handleSettingChange('loginAlerts', checked)}
              />
            </div>
            
            <Button variant="outline" className="w-full border-[#F6B800] text-[#F6B800]">
              <Lock className="w-4 h-4 mr-2" />
              Changer le mot de passe
            </Button>
          </CardContent>
        </Card>

        {/* Préférences */}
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
              <Select value={settings.language} onValueChange={(value) => handleSettingChange('language', value)}>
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
              <Select value={settings.timezone} onValueChange={(value) => handleSettingChange('timezone', value)}>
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
              <Select value={settings.currency} onValueChange={(value) => handleSettingChange('currency', value)}>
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

        {/* Paramètres business */}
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
                  onChange={(e) => handleSettingChange('businessName', e.target.value)}
                  className="bg-gray-700 border-gray-600"
                />
              </div>
              
              <div>
                <Label>Type d'établissement</Label>
                <Select value={settings.businessType} onValueChange={(value) => handleSettingChange('businessType', value)}>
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
                onCheckedChange={(checked) => handleSettingChange('autoAcceptBookings', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="minimumNotice">Préavis minimum (heures)</Label>
              <Input
                id="minimumNotice"
                type="number"
                value={settings.minimumNotice}
                onChange={(e) => handleSettingChange('minimumNotice', e.target.value)}
                className="bg-gray-700 border-gray-600"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bouton de sauvegarde */}
      <div className="flex justify-end">
        <Button 
          onClick={handleSave}
          className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
        >
          <Save className="w-4 h-4 mr-2" />
          Sauvegarder les paramètres
        </Button>
      </div>
    </div>
  );
};

export default HotelierSettings;
