
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Database, Shield, Bell, Zap } from 'lucide-react';

export const SystemSettings = () => {
  const systemInfo = [
    {
      category: 'Base de données',
      icon: Database,
      status: 'Opérationnel',
      statusColor: 'bg-green-500',
      details: 'Supabase PostgreSQL - Dernière sauvegarde: Il y a 2h',
    },
    {
      category: 'Sécurité',
      icon: Shield,
      status: 'Sécurisé',
      statusColor: 'bg-green-500',
      details: 'SSL/TLS activé - Authentification 2FA disponible',
    },
    {
      category: 'Notifications',
      icon: Bell,
      status: 'Actif',
      statusColor: 'bg-blue-500',
      details: 'Email et SMS configurés - Resend & Twilio',
    },
    {
      category: 'Performance',
      icon: Zap,
      status: 'Optimisé',
      statusColor: 'bg-yellow-500',
      details: 'CDN activé - Cache Redis opérationnel',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Paramètres Système
          </CardTitle>
          <CardDescription className="text-gray-400">
            Configuration et état des services de la plateforme
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {systemInfo.map(({ category, icon: Icon, status, statusColor, details }) => (
          <Card key={category} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon className="w-5 h-5 text-[#F6B800]" />
                  <h3 className="text-lg font-semibold text-white">{category}</h3>
                </div>
                <Badge className={`${statusColor} text-white border-0`}>
                  {status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-3">{details}</p>
              <Button 
                variant="outline" 
                size="sm"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              >
                Configurer
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Actions Système</CardTitle>
          <CardDescription className="text-gray-400">
            Outils de maintenance et gestion avancée
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline"
              className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
            >
              Sauvegarde manuelle
            </Button>
            <Button 
              variant="outline"
              className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
            >
              Vider le cache
            </Button>
            <Button 
              variant="outline"
              className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white"
            >
              Logs système
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
