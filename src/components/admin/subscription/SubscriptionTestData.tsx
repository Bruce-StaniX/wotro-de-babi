
import React from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { SubscriptionService } from '@/services/subscriptionService';

const SubscriptionTestData = () => {
  const { toast } = useToast();

  const addTestSubscriptions = async () => {
    try {
      // Ajouter quelques abonnements de test
      const testSubscriptions = [
        {
          establishment_id: 'hotel-luxe-01',
          plan_id: '', // Sera défini dynamiquement
          user_id: 'user-test-01',
          end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 jours
          auto_renew: true
        },
        {
          establishment_id: 'hotel-standard-02', 
          plan_id: '', // Sera défini dynamiquement
          user_id: 'user-test-02',
          end_date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 jours
          auto_renew: false
        }
      ];

      // Récupérer les plans disponibles
      const plans = await SubscriptionService.getSubscriptionPlans();
      if (plans.length > 0) {
        testSubscriptions[0].plan_id = plans[0].id;
        testSubscriptions[1].plan_id = plans[1]?.id || plans[0].id;

        // Créer les abonnements
        for (const subscription of testSubscriptions) {
          await SubscriptionService.createSubscription(subscription);
        }
      }

      toast({
        title: "Données de test ajoutées",
        description: "Les abonnements de test ont été créés avec succès.",
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout des données de test:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter les données de test.",
        variant: "destructive"
      });
    }
  };

  const addTestViolations = async () => {
    try {
      const testViolations = [
        {
          establishment_id: 'hotel-luxe-01',
          violation_type: 'non_payment' as const,
          severity: 'high' as const,
          description: 'Paiement en retard de plus de 30 jours'
        },
        {
          establishment_id: 'hotel-standard-02',
          violation_type: 'content_violation' as const,
          severity: 'medium' as const,
          description: 'Contenu inapproprié signalé par des utilisateurs'
        }
      ];

      for (const violation of testViolations) {
        await SubscriptionService.createViolation(violation);
      }

      toast({
        title: "Violations de test ajoutées",
        description: "Les violations de test ont été créées avec succès.",
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout des violations de test:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter les violations de test.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      <Button
        onClick={addTestSubscriptions}
        variant="outline"
        size="sm"
        className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
      >
        Ajouter abonnements de test
      </Button>
      <Button
        onClick={addTestViolations}
        variant="outline"
        size="sm"
        className="border-red-500 text-red-400 hover:bg-red-500/10"
      >
        Ajouter violations de test
      </Button>
    </div>
  );
};

export default SubscriptionTestData;
