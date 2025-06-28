
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  CreditCard, 
  Search, 
  Plus,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  SubscriptionService, 
  SubscriptionPlan, 
  EstablishmentSubscription, 
  SubscriptionPayment,
  CreateSubscriptionData 
} from '@/services/subscriptionService';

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'suspended': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      case 'expired': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'suspended': return <Clock className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      case 'expired': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F6B800] mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement des abonnements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-[#F6B800]">Gestion des Abonnements</CardTitle>
              <p className="text-gray-400">Suivez et gérez les abonnements des établissements</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#F6B800] text-black hover:bg-yellow-500">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvel Abonnement
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-800 border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-[#F6B800]">Créer un Nouvel Abonnement</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Créez un abonnement pour un établissement
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-300">ID Établissement</Label>
                    <Input
                      value={newSubscription.establishment_id}
                      onChange={(e) => setNewSubscription(prev => ({ ...prev, establishment_id: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="ID de l'établissement"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Plan d'abonnement</Label>
                    <Select 
                      value={newSubscription.plan_id} 
                      onValueChange={(value) => setNewSubscription(prev => ({ ...prev, plan_id: value }))}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Sélectionner un plan" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        {plans.map((plan) => (
                          <SelectItem key={plan.id} value={plan.id} className="text-white">
                            {plan.name} - {plan.price} {plan.currency}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-300">ID Utilisateur</Label>
                    <Input
                      value={newSubscription.user_id}
                      onChange={(e) => setNewSubscription(prev => ({ ...prev, user_id: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="ID de l'utilisateur"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Date de fin</Label>
                    <Input
                      type="datetime-local"
                      value={newSubscription.end_date}
                      onChange={(e) => setNewSubscription(prev => ({ ...prev, end_date: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setIsCreateDialogOpen(false)}
                      className="border-gray-600 text-gray-300"
                    >
                      Annuler
                    </Button>
                    <Button
                      onClick={handleCreateSubscription}
                      className="bg-[#F6B800] hover:bg-yellow-500 text-black"
                      disabled={!newSubscription.establishment_id || !newSubscription.plan_id || !newSubscription.user_id || !newSubscription.end_date}
                    >
                      Créer
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="flex items-center space-x-2 mt-4">
            <Search className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher par établissement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-700 border-gray-600 text-white"
            />
          </div>
        </CardHeader>
        
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700">
                <TableHead className="text-gray-300">Établissement</TableHead>
                <TableHead className="text-gray-300">Plan</TableHead>
                <TableHead className="text-gray-300">Statut</TableHead>
                <TableHead className="text-gray-300">Date de fin</TableHead>
                <TableHead className="text-gray-300">Auto-renouvellement</TableHead>
                <TableHead className="text-gray-300">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscriptions.map((subscription) => (
                <TableRow key={subscription.id} className="border-gray-700">
                  <TableCell className="text-white font-mono text-sm">
                    {subscription.establishment_id}
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {subscription.subscription_plans?.name || 'Plan non trouvé'}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(subscription.status)}
                      <Badge className={`${getStatusColor(subscription.status)} text-white`}>
                        {subscription.status.toUpperCase()}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {new Date(subscription.end_date).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {subscription.auto_renew ? 'Oui' : 'Non'}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      {subscription.status === 'active' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(subscription.id, 'suspended')}
                          className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                          title="Suspendre"
                        >
                          <Clock className="w-3 h-3" />
                        </Button>
                      )}
                      {subscription.status === 'suspended' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(subscription.id, 'active')}
                          className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                          title="Réactiver"
                        >
                          <CheckCircle className="w-3 h-3" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusChange(subscription.id, 'cancelled')}
                        className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                        title="Annuler"
                      >
                        <XCircle className="w-3 h-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionManager;
