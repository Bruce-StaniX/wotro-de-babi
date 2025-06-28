import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  SubscriptionService, 
  SubscriptionPlan, 
  EstablishmentSubscription, 
  SubscriptionPayment,
  CreateSubscriptionData 
} from '@/services/subscriptionService';
import SubscriptionHeader from './subscription/SubscriptionHeader';
import CreateSubscriptionForm from './subscription/CreateSubscriptionForm';
import SubscriptionTable from './subscription/SubscriptionTable';
import LoadingSpinner from './subscription/LoadingSpinner';
import SubscriptionTestData from './subscription/SubscriptionTestData';

const SubscriptionManager = () => {
  console.log('SubscriptionManager: Component rendering');
  
  const [subscriptions, setSubscriptions] = useState<EstablishmentSubscription[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [payments, setPayments] = useState<SubscriptionPayment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [newSubscription, setNewSubscription] = useState<CreateSubscriptionData>({
    establishment_id: '',
    plan_id: '',
    user_id: '',
    end_date: '',
    auto_renew: true
  });

  useEffect(() => {
    console.log('SubscriptionManager: useEffect triggered, loading data');
    loadData();
  }, []);

  const loadData = async () => {
    try {
      console.log('SubscriptionManager: Starting data load');
      setLoading(true);
      const [subscriptionsData, plansData, paymentsData] = await Promise.all([
        SubscriptionService.getEstablishmentSubscriptions(),
        SubscriptionService.getSubscriptionPlans(),
        SubscriptionService.getSubscriptionPayments()
      ]);
      
      console.log('SubscriptionManager: Data loaded', { 
        subscriptions: subscriptionsData.length, 
        plans: plansData.length, 
        payments: paymentsData.length 
      });
      
      setSubscriptions(subscriptionsData);
      setPlans(plansData);
      setPayments(paymentsData);
    } catch (error) {
      console.error('SubscriptionManager: Error loading data:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les données des abonnements.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredSubscriptions = subscriptions.filter(subscription =>
    subscription.establishment_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateSubscription = async () => {
    try {
      console.log('SubscriptionManager: Creating subscription', newSubscription);
      await SubscriptionService.createSubscription(newSubscription);
      await loadData();
      setIsCreateDialogOpen(false);
      setNewSubscription({
        establishment_id: '',
        plan_id: '',
        user_id: '',
        end_date: '',
        auto_renew: true
      });
      
      toast({
        title: "Abonnement créé",
        description: "L'abonnement a été créé avec succès.",
      });
    } catch (error) {
      console.error('SubscriptionManager: Error creating subscription:', error);
      toast({
        title: "Erreur",
        description: "Impossible de créer l'abonnement.",
        variant: "destructive"
      });
    }
  };

  const handleStatusChange = async (subscriptionId: string, newStatus: EstablishmentSubscription['status']) => {
    try {
      console.log('SubscriptionManager: Updating subscription status', { subscriptionId, newStatus });
      await SubscriptionService.updateSubscriptionStatus(subscriptionId, newStatus);
      await loadData();
      
      toast({
        title: "Statut mis à jour",
        description: "Le statut de l'abonnement a été modifié.",
      });
    } catch (error) {
      console.error('SubscriptionManager: Error updating status:', error);
      toast({
        title: "Erreur",
        description: "Impossible de modifier le statut.",
        variant: "destructive"
      });
    }
  };

  const handleCancelCreate = () => {
    console.log('SubscriptionManager: Canceling subscription creation');
    setIsCreateDialogOpen(false);
    setNewSubscription({
      establishment_id: '',
      plan_id: '',
      user_id: '',
      end_date: '',
      auto_renew: true
    });
  };

  console.log('SubscriptionManager: Rendering with loading state:', loading);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <div className="text-white">
        <h2 className="text-2xl font-bold text-[#F6B800] mb-2">Gestion des Abonnements</h2>
        <p className="text-gray-300 mb-6">
          Gérez les abonnements des établissements, créez de nouveaux abonnements et suivez les paiements.
        </p>
      </div>

      <SubscriptionTestData />
      
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <SubscriptionHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            isCreateDialogOpen={isCreateDialogOpen}
            onCreateDialogChange={setIsCreateDialogOpen}
          >
            <CreateSubscriptionForm
              newSubscription={newSubscription}
              onSubscriptionChange={setNewSubscription}
              plans={plans}
              onSubmit={handleCreateSubscription}
              onCancel={handleCancelCreate}
            />
          </SubscriptionHeader>
        </CardHeader>
        
        <CardContent>
          <SubscriptionTable
            subscriptions={filteredSubscriptions}
            onStatusChange={handleStatusChange}
          />
          
          {filteredSubscriptions.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-400">
                {subscriptions.length === 0 
                  ? "Aucun abonnement trouvé. Utilisez le bouton ci-dessus pour ajouter des données de test." 
                  : "Aucun abonnement trouvé avec ces critères de recherche."
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionManager;
