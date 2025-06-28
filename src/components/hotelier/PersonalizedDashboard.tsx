
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useHotelierAuth } from '@/hooks/useHotelierAuth';
import { Building2, Calendar, TrendingUp, Users } from 'lucide-react';

const PersonalizedDashboard = () => {
  const { hotelierInfo } = useHotelierAuth();

  // Données mockées spécifiques à chaque hôtelier
  const getHotelierStats = (hotelierID: string) => {
    // Simulation de données personnalisées basées sur l'ID
    const baseStats = {
      totalHotels: Math.floor(Math.random() * 5) + 1,
      monthlyBookings: Math.floor(Math.random() * 50) + 10,
      revenue: Math.floor(Math.random() * 500000) + 100000,
      averageRating: (Math.random() * 2 + 3).toFixed(1)
    };
    
    return baseStats;
  };

  const stats = hotelierInfo ? getHotelierStats(hotelierInfo.hotelierID) : null;

  if (!hotelierInfo || !stats) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#F6B800] to-orange-500 p-6 rounded-lg">
        <h1 className="text-2xl font-bold text-[#121212] mb-2">
          Bienvenue, {hotelierInfo.email.split('@')[0]}
        </h1>
        <p className="text-[#121212]/80">
          Votre espace personnel de gestion hôtelière
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Mes Établissements
            </CardTitle>
            <Building2 className="h-4 w-4 text-[#F6B800]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#F6B800]">{stats.totalHotels}</div>
            <p className="text-xs text-gray-400">
              Établissements actifs
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Réservations ce mois
            </CardTitle>
            <Calendar className="h-4 w-4 text-[#F6B800]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#F6B800]">{stats.monthlyBookings}</div>
            <p className="text-xs text-gray-400">
              +12% par rapport au mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Chiffre d'affaires
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-[#F6B800]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#F6B800]">
              {stats.revenue.toLocaleString()} F
            </div>
            <p className="text-xs text-gray-400">
              Ce mois-ci
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              Note moyenne
            </CardTitle>
            <Users className="h-4 w-4 text-[#F6B800]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#F6B800]">{stats.averageRating}/5</div>
            <p className="text-xs text-gray-400">
              Satisfaction client
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800]">Informations du compte</CardTitle>
          <CardDescription className="text-gray-400">
            Détails de votre espace hôtelier
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <span className="text-gray-400">Email: </span>
              <span className="text-white">{hotelierInfo.email}</span>
            </div>
            <div>
              <span className="text-gray-400">ID Hôtelier: </span>
              <span className="text-white">{hotelierInfo.hotelierID}</span>
            </div>
            <div>
              <span className="text-gray-400">Dernière connexion: </span>
              <span className="text-white">
                {new Date(hotelierInfo.loginTime).toLocaleString('fr-FR')}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PersonalizedDashboard;
