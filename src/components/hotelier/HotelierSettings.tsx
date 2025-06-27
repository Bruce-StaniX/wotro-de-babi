
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import HotelierCodeSettings from './HotelierCodeSettings';
import ProfileSection from './settings/ProfileSection';
import NotificationsSection from './settings/NotificationsSection';
import SecuritySection from './settings/SecuritySection';
import PreferencesSection from './settings/PreferencesSection';
import BusinessSection from './settings/BusinessSection';

const HotelierSettings = () => {
  const { toast } = useToast();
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
        <ProfileSection 
          settings={{
            firstName: settings.firstName,
            lastName: settings.lastName,
            email: settings.email,
            phone: settings.phone,
            bio: settings.bio
          }}
          onSettingChange={handleSettingChange}
        />

        {/* Notifications */}
        <NotificationsSection
          settings={{
            emailNotifications: settings.emailNotifications,
            smsNotifications: settings.smsNotifications,
            bookingAlerts: settings.bookingAlerts,
            reviewAlerts: settings.reviewAlerts
          }}
          onSettingChange={handleSettingChange}
        />

        {/* Sécurité */}
        <SecuritySection
          settings={{
            twoFactorAuth: settings.twoFactorAuth,
            loginAlerts: settings.loginAlerts
          }}
          onSettingChange={handleSettingChange}
        />

        {/* Préférences */}
        <PreferencesSection
          settings={{
            language: settings.language,
            timezone: settings.timezone,
            currency: settings.currency
          }}
          onSettingChange={handleSettingChange}
        />

        {/* Paramètres business */}
        <BusinessSection
          settings={{
            businessName: settings.businessName,
            businessType: settings.businessType,
            autoAcceptBookings: settings.autoAcceptBookings,
            minimumNotice: settings.minimumNotice
          }}
          onSettingChange={handleSettingChange}
        />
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
