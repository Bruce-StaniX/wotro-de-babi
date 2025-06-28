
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

const SubscriptionManager = () => {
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
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [subscriptionsData, plansData, paymentsData] = await Promise.all([
        SubscriptionService.getEstablishmentSubscriptions(),
        SubscriptionService.getSubscriptionPlans(),
        SubscriptionService.getSubscriptionPayments()
      ]);
      
      setSubscriptions(subscriptionsData);
      setPlans(plansData);
      setPayments(paymentsData);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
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
      toast({
        title: "Erreur",
        description: "Impossible de créer l'abonnement.",
        variant: "destructive"
      });
    }
  };

  const handleStatusChange = async (subscriptionId: string, newStatus: EstablishmentSubscription['status']) => {
    try {
      await SubscriptionService.updateSubscriptionStatus(subscriptionId, newStatus);
      await loadData();
      
      toast({
        title: "Statut mis à jour",
        description: "Le statut de l'abonnement a été modifié.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de modifier le statut.",
        variant: "destructive"
      });
    }
  };

  const handleCancelCreate = () => {
    setIsCreateDialogOpen(false);
    setNewSubscription({
      establishment_id: '',
      plan_id: '',
      user_id: '',
      end_date: '',
      auto_renew: true
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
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
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionManager;
