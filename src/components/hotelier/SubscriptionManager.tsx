import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import {
  CreditCard,
  Check,
  X,
  Crown,
  Zap,
  BarChart3,
  Users,
  MessageSquare,
  Camera,
  Calendar,
  TrendingUp
} from 'lucide-react';
import PlanUpgradeDialog from './PlanUpgradeDialog';

interface SubscriptionManagerProps {
  onNavigateToBilling?: () => void;
}

const SubscriptionManager: React.FC<SubscriptionManagerProps> = ({ onNavigateToBilling }) => {
  const [currentPlan, setCurrentPlan] = useState('premium');
  const [upgradeDialog, setUpgradeDialog] = useState<{
    isOpen: boolean;
    plan: any;
    isDowngrade: boolean;
  }>({
    isOpen: false,
    plan: null,
    isDowngrade: false
  });
  const { toast } = useToast();

  const plans = [
    {
      id: 'freemium',
      name: 'Freemium',
      price: 0,
      period: 'Gratuit',
      icon: Zap,
      color: 'text-green-400',
      bgColor: 'bg-green-500',
      features: [
        { name: '1 établissement', included: true },
        { name: 'Photos limitées (3)', included: true },
        { name: 'Statistiques de base', included: true },
        { name: 'Support email', included: true },
        { name: 'Tarification dynamique', included: false },
        { name: 'Statistiques avancées', included: false },
        { name: 'Messagerie illimitée', included: false },
        { name: 'Promotions avancées', included: false }
      ],
      limits: {
        hotels: 1,
        photos: 3,
        messages: 50,
        analytics: 'basic'
      }
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 25000,
      period: 'par mois',
      icon: Crown,
      color: 'text-[#F6B800]',
      bgColor: 'bg-[#F6B800]',
      popular: true,
      features: [
        { name: 'Établissements illimités', included: true },
        { name: 'Photos illimitées', included: true },
        { name: 'Statistiques avancées', included: true },
        { name: 'Support prioritaire', included: true },
        { name: 'Tarification dynamique', included: true },
        { name: 'Messagerie illimitée', included: true },
        { name: 'Promotions avancées', included: true },
        { name: 'Rapports détaillés', included: true }
      ],
      limits: {
        hotels: 'unlimited',
        photos: 'unlimited',
        messages: 'unlimited',
        analytics: 'advanced'
      }
    }
  ];

  const currentPlanData = plans.find(plan => plan.id === currentPlan);

  const usage = {
    hotels: { current: 2, limit: currentPlan === 'premium' ? 'unlimited' : 1 },
    photos: { current: 24, limit: currentPlan === 'premium' ? 'unlimited' : 3 },
    messages: { current: 156, limit: currentPlan === 'premium' ? 'unlimited' : 50 },
    views: { current: 1247, limit: 'unlimited' }
  };

  const getUsagePercentage = (current, limit) => {
    if (limit === 'unlimited') return 0;
    return Math.min((current / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handlePlanChange = (plan) => {
    console.log('Changement de plan demandé:', plan);
    const isDowngrade = plan.id === 'freemium' && currentPlan === 'premium';
    
    setUpgradeDialog({
      isOpen: true,
      plan: plan,
      isDowngrade: isDowngrade
    });
    
    console.log('Dialog ouvert:', { planName: plan.name, isDowngrade });
  };

  const handleUpgradeConfirm = () => {
    console.log('Confirmation du changement de plan');
    const newPlan = upgradeDialog.plan;
    
    if (newPlan) {
      setCurrentPlan(newPlan.id);
      
      toast({
        title: "Plan mis à jour !",
        description: `Vous êtes maintenant sur le plan ${newPlan.name}.`,
        duration: 3000,
      });
      
      console.log('Plan changé vers:', newPlan.name);
    }
    
    closeUpgradeDialog();
  };

  const closeUpgradeDialog = () => {
    setUpgradeDialog({ isOpen: false, plan: null, isDowngrade: false });
  };

  const handleBillingClick = () => {
    if (onNavigateToBilling) {
      onNavigateToBilling();
      toast({
        title: "Redirection vers la facturation",
        description: "Vous allez être redirigé vers la gestion de la facturation",
        duration: 2000,
      });
    } else {
      toast({
        title: "Accès à la facturation",
        description: "Veuillez accéder à l'onglet Facturation pour gérer vos paiements",
        duration: 3000,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Gestion de l'Abonnement</h2>
          <p className="text-gray-400">Gérez votre plan et votre facturation</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className={`${currentPlanData?.bgColor} text-white`}>
            Plan {currentPlanData?.name}
          </Badge>
          <Button 
            className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            onClick={handleBillingClick}
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Facturation
          </Button>
        </div>
      </div>

      {/* Utilisation actuelle */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Utilisation Actuelle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Établissements</span>
                <span className="text-sm text-[#FFF8F0]">
                  {usage.hotels.current} / {usage.hotels.limit === 'unlimited' ? '∞' : usage.hotels.limit}
                </span>
              </div>
              {usage.hotels.limit !== 'unlimited' && (
                <Progress 
                  value={getUsagePercentage(usage.hotels.current, usage.hotels.limit)} 
                  className="h-2"
                />
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Photos</span>
                <span className="text-sm text-[#FFF8F0]">
                  {usage.photos.current} / {usage.photos.limit === 'unlimited' ? '∞' : usage.photos.limit}
                </span>
              </div>
              {usage.photos.limit !== 'unlimited' && (
                <Progress 
                  value={getUsagePercentage(usage.photos.current, usage.photos.limit)} 
                  className="h-2"
                />
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Messages</span>
                <span className="text-sm text-[#FFF8F0]">
                  {usage.messages.current} / {usage.messages.limit === 'unlimited' ? '∞' : usage.messages.limit}
                </span>
              </div>
              {usage.messages.limit !== 'unlimited' && (
                <Progress 
                  value={getUsagePercentage(usage.messages.current, usage.messages.limit)} 
                  className="h-2"
                />
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Vues ce mois</span>
                <span className="text-sm text-[#F6B800] font-semibold">{usage.views.current}</span>
              </div>
              <div className="flex items-center text-xs text-green-400">
                <TrendingUp className="w-3 h-3 mr-1" />
                +23% vs mois dernier
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plans disponibles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <Card 
            key={plan.id} 
            className={`${
              plan.id === currentPlan 
                ? 'border-[#F6B800] bg-[#F6B800]/5' 
                : 'border-gray-700 bg-gray-800'
            } relative`}
          >
            {plan.popular && (
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-[#F6B800] text-black">
                  Le plus populaire
                </Badge>
              </div>
            )}
            
            <CardHeader className="text-center">
              <div className="flex justify-center mb-2">
                <plan.icon className={`w-12 h-12 ${plan.color}`} />
              </div>
              <CardTitle className="text-2xl text-[#FFF8F0]">{plan.name}</CardTitle>
              <div className="text-3xl font-bold text-[#F6B800]">
                {plan.price === 0 ? 'Gratuit' : `${plan.price.toLocaleString()} FCFA`}
              </div>
              <p className="text-gray-400">{plan.period}</p>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-[#FFF8F0]' : 'text-gray-500'}`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                {plan.id === currentPlan ? (
                  <Button disabled className="w-full bg-gray-600 text-gray-300">
                    Plan actuel
                  </Button>
                ) : (
                  <Button 
                    className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                    onClick={() => {
                      console.log('Clic sur le bouton pour le plan:', plan.name);
                      handlePlanChange(plan);
                    }}
                  >
                    {plan.id === 'premium' ? 'Passer au Premium' : 'Rétrograder vers Freemium'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Historique de facturation */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Historique de Facturation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2024-06-01', amount: 25000, status: 'paid', invoice: 'INV-2024-006' },
              { date: '2024-05-01', amount: 25000, status: 'paid', invoice: 'INV-2024-005' },
              { date: '2024-04-01', amount: 25000, status: 'paid', invoice: 'INV-2024-004' },
              { date: '2024-03-01', amount: 25000, status: 'failed', invoice: 'INV-2024-003' }
            ].map((invoice, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-medium text-[#FFF8F0]">{invoice.invoice}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(invoice.date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="font-semibold text-[#FFF8F0]">
                    {invoice.amount.toLocaleString()} FCFA
                  </span>
                  <Badge 
                    className={
                      invoice.status === 'paid' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-red-500 text-white'
                    }
                  >
                    {invoice.status === 'paid' ? 'Payé' : 'Échec'}
                  </Badge>
                  <Button variant="outline" size="sm" className="border-gray-600 text-gray-300">
                    Télécharger
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <PlanUpgradeDialog
        isOpen={upgradeDialog.isOpen}
        onClose={closeUpgradeDialog}
        onUpgrade={handleUpgradeConfirm}
        planName={upgradeDialog.plan?.name || ''}
        price={upgradeDialog.plan?.price || 0}
        isDowngrade={upgradeDialog.isDowngrade}
      />
    </div>
  );
};

export default SubscriptionManager;
