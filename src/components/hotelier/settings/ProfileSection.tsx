
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { User } from 'lucide-react';

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
}

interface ProfileSectionProps {
  settings: ProfileData;
  onSettingChange: (key: string, value: string) => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ settings, onSettingChange }) => {
  return (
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
              onChange={(e) => onSettingChange('firstName', e.target.value)}
              className="bg-gray-700 border-gray-600"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Nom</Label>
            <Input
              id="lastName"
              value={settings.lastName}
              onChange={(e) => onSettingChange('lastName', e.target.value)}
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
            onChange={(e) => onSettingChange('email', e.target.value)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
        
        <div>
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            value={settings.phone}
            onChange={(e) => onSettingChange('phone', e.target.value)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
        
        <div>
          <Label htmlFor="bio">Biographie</Label>
          <Textarea
            id="bio"
            value={settings.bio}
            onChange={(e) => onSettingChange('bio', e.target.value)}
            className="bg-gray-700 border-gray-600"
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileSection;
