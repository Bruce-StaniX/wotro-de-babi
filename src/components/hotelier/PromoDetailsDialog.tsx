
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Calendar,
  Users,
  Eye,
  TrendingUp,
  Percent,
  Building2,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface PromoDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  promo: {
    id: string;
    name: string;
    type: string;
    value: number;
    code: string;
    description: string;
    startDate: string;
    endDate: string;
    status: string;
    uses: number;
    maxUses: number;
    conditions: string[];
    hotels: string[];
    views: number;
    conversions: number;
  } | null;
}

const PromoDetailsDialog: React.FC<PromoDetailsDialogProps> = ({
  isOpen,
  onClose,
  promo
}) => {
  if (!promo) return null;

  const hotels = [
    { id: '1', name: 'Villa Prestige Cocody' },
    { id: '2', name: 'Relax Inn Plateau' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'expired': return 'bg-red-500';
      case 'scheduled': return 'bg-blue-500';
      case 'paused': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'expired': return 'Expirée';
      case 'scheduled': return 'Programmée';
      case 'paused': return 'En pause';
      default: return 'Inconnue';
    }
  };

  const getConditionText = (condition: string) => {
    switch (condition) {
      case 'weekend': return 'Week-ends uniquement';
      case 'new_customer': return 'Nouveaux clients';
      case 'min_3h': return 'Minimum 3 heures';
      case 'night_booking': return 'Réservations nocturnes';
      default: return condition;
    }
  };

  const getConversionRate = (views: number, conversions: number) => {
    if (views === 0) return 0;
    return ((conversions / views) * 100).toFixed(1);
  };

  const getUsagePercentage = (uses: number, maxUses: number) => {
    return ((uses / maxUses) * 100).toFixed(1);
  };

  const isExpiringSoon = () => {
    const endDate = new Date(promo.endDate);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-[#F6B800] text-xl">{promo.name}</DialogTitle>
            <Badge className={`${getStatusColor(promo.status)} text-white`}>
              {getStatusText(promo.status)}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informations générales */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Percent className="w-5 h-5 mr-2" />
                Informations générales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Code promotion</p>
                  <p className="text-[#F6B800] font-mono text-lg">{promo.code}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Type de réduction</p>
                  <p className="text-[#FFF8F0]">
                    {promo.type === 'percentage' ? 'Pourcentage' : 'Montant fixe'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Valeur de la réduction</p>
                <p className="text-[#F6B800] text-xl font-bold">
                  {promo.type === 'percentage' ? `${promo.value}%` : `${promo.value.toLocaleString()} FCFA`}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Description</p>
                <p className="text-[#FFF8F0]">{promo.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Période et statut */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Période et statut
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Date de début</p>
                  <p className="text-[#FFF8F0]">{new Date(promo.startDate).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Date de fin</p>
                  <p className="text-[#FFF8F0]">{new Date(promo.endDate).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
              {isExpiringSoon() && (
                <div className="flex items-center p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
                  <Clock className="w-5 h-5 text-yellow-400 mr-2" />
                  <span className="text-yellow-400 text-sm">
                    Cette promotion expire bientôt !
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Statistiques d'utilisation */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Statistiques d'utilisation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Eye className="w-6 h-6 text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{promo.views}</p>
                  <p className="text-sm text-gray-400">Vues</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{promo.conversions}</p>
                  <p className="text-sm text-gray-400">Conversions</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Percent className="w-6 h-6 text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{getConversionRate(promo.views, promo.conversions)}%</p>
                  <p className="text-sm text-gray-400">Taux de conversion</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <CheckCircle className="w-6 h-6 text-yellow-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{getUsagePercentage(promo.uses, promo.maxUses)}%</p>
                  <p className="text-sm text-gray-400">Utilisation</p>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-gray-600 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-400">Utilisations</span>
                  <span className="text-sm text-[#FFF8F0]">{promo.uses} / {promo.maxUses}</span>
                </div>
                <div className="w-full bg-gray-500 rounded-full h-2">
                  <div 
                    className="bg-[#F6B800] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getUsagePercentage(promo.uses, promo.maxUses)}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Établissements concernés */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                Établissements concernés
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {promo.hotels.map((hotelId) => {
                  const hotel = hotels.find(h => h.id === hotelId);
                  return (
                    <div key={hotelId} className="flex items-center p-3 bg-gray-600 rounded-lg">
                      <Building2 className="w-4 h-4 text-[#F6B800] mr-3" />
                      <span className="text-[#FFF8F0]">{hotel?.name || 'Établissement inconnu'}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Conditions d'application */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Conditions d'application
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {promo.conditions.map((condition, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-600 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-3" />
                    <span className="text-[#FFF8F0]">{getConditionText(condition)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PromoDetailsDialog;
