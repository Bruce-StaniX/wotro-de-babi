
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
  Eye, 
  Pause, 
  Play, 
  X,
  Plus,
  Calendar,
  DollarSign
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SubscriptionService, EstablishmentSubscription, SubscriptionPlan } from '@/services/subscriptionService';

const SubscriptionManager = () => {
  const [subscriptions, setSubscriptions] = useState<EstablishmentSubscription[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubscription, setSelectedSubscription] = useState<EstablishmentSubscription | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [newSubscription, setNewSubscription] = useState({
    establishment_id: '',
    plan_id: '',
    end_date: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [subscriptionsData, plansData] = await Promise.all([
        SubscriptionService.getEstablishmentSubscriptions(),
        SubscriptionService.getSubscriptionPlans()
      ]);
      
      setSubscriptions(subscriptionsData);
      setPlans(plansData);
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

  const filteredSubscriptions = subscriptions.filter(sub =>
    sub.establishment_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = async (subscriptionId: string, newStatus: EstablishmentSubscription['status']) => {
    try {
      await SubscriptionService.updateSubscriptionStatus(subscriptionId, newStatus);
      await loadData();
      
      toast({
        title: "Statut mis à jour",
        description: `L'abonnement a été ${newStatus === 'suspended' ? 'suspendu' : newStatus === 'active' ? 'activé' : newStatus}.`,
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut.",
        variant: "destructive"
      });
    }
  };

  const handleCreateSubscription = async () => {
    try {
      const endDate = new Date(newSubscription.end_date);
      const nextBilling = new Date(endDate);
      nextBilling.setMonth(nextBilling.getMonth() + 1);

      await SubscriptionService.createSubscription({
        establishment_id: newSubscription.establishment_id,
        plan_id: newSubscription.plan_id,
        end_date: endDate.toISOString(),
        next_billing_date: nextBilling.toISOString(),
        user_id: 'temp-user-id' // À remplacer par l'ID utilisateur réel
      });

      await loadData();
      setIsCreateDialogOpen(false);
      setNewSubscription({ establishment_id: '', plan_id: '', end_date: '' });
      
      toast({
        title: "Abonnement créé",
        description: "Le nouvel abonnement a été créé avec succès.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de créer l'abonnement.",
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'suspended': return 'Suspendu';
      case 'cancelled': return 'Annulé';
      case 'expired': return 'Expiré';
      default: return status;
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
              <p className="text-gray-400">Suivez et gérez tous les abonnements des établissements</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvel Abonnement
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-800 border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-[#F6B800]">Créer un Nouvel Abonnement</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Créez un nouvel abonnement pour un établissement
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
                    <Label className="text-gray-300">Plan</Label>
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
                            {plan.name} - {plan.price.toLocaleString()} {plan.currency}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-300">Date de fin</Label>
                    <Input
                      type="date"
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
                      className="bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
                      disabled={!newSubscription.establishment_id || !newSubscription.plan_id || !newSubscription.end_date}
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
              placeholder="Rechercher par ID établissement..."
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
                <TableHead className="text-gray-300">Date fin</TableHead>
                <TableHead className="text-gray-300">Prochain paiement</TableHead>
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
                    {subscription.subscription_plans?.name || 'Plan inconnu'}
                    <div className="text-xs text-gray-500">
                      {subscription.subscription_plans?.price.toLocaleString()} {subscription.subscription_plans?.currency}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(subscription.status)} text-white`}>
                      {getStatusText(subscription.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {new Date(subscription.end_date).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {subscription.next_billing_date ? 
                      new Date(subscription.next_billing_date).toLocaleDateString('fr-FR') : 
                      'N/A'
                    }
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedSubscription(subscription);
                          setIsViewDialogOpen(true);
                        }}
                        className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                        title="Voir les détails"
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      
                      {subscription.status === 'active' ? (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                              title="Suspendre l'abonnement"
                            >
                              <Pause className="w-3 h-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-gray-800 border-gray-700">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-[#F6B800]">Suspendre l'abonnement</AlertDialogTitle>
                              <AlertDialogDescription className="text-gray-400">
                                Voulez-vous suspendre cet abonnement ? L'établissement perdra l'accès aux services.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="border-gray-600 text-gray-300">
                                Annuler
                              </AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleStatusChange(subscription.id, 'suspended')}
                                className="bg-yellow-600 hover:bg-yellow-700"
                              >
                                Suspendre
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      ) : subscription.status === 'suspended' ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(subscription.id, 'active')}
                          className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                          title="Réactiver l'abonnement"
                        >
                          <Play className="w-3 h-3" />
                        </Button>
                      ) : null}
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                            title="Annuler l'abonnement"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-gray-800 border-gray-700">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-[#F6B800]">Annuler l'abonnement</AlertDialogTitle>
                            <AlertDialogDescription className="text-gray-400">
                              Voulez-vous annuler définitivement cet abonnement ? Cette action est irréversible.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-gray-600 text-gray-300">
                              Non
                            </AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleStatusChange(subscription.id, 'cancelled')}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Oui, annuler
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog de visualisation des détails */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#F6B800]">Détails de l'Abonnement</DialogTitle>
          </DialogHeader>
          {selectedSubscription && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300">ID Établissement</Label>
                  <p className="text-white font-mono">{selectedSubscription.establishment_id}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Plan</Label>
                  <p className="text-white">{selectedSubscription.subscription_plans?.name}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Statut</Label>
                  <Badge className={`${getStatusColor(selectedSubscription.status)} text-white`}>
                    {getStatusText(selectedSubscription.status)}
                  </Badge>
                </div>
                <div>
                  <Label className="text-gray-300">Renouvellement automatique</Label>
                  <p className="text-white">{selectedSubscription.auto_renew ? 'Oui' : 'Non'}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Date de début</Label>
                  <p className="text-white">{new Date(selectedSubscription.start_date).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <Label className="text-gray-300">Date de fin</Label>
                  <p className="text-white">{new Date(selectedSubscription.end_date).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
              
              {selectedSubscription.subscription_plans && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h4 className="text-[#F6B800] font-semibold mb-2">Détails du Plan</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Prix :</span>
                      <span className="text-white ml-2">
                        {selectedSubscription.subscription_plans.price.toLocaleString()} {selectedSubscription.subscription_plans.currency}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Période :</span>
                      <span className="text-white ml-2">{selectedSubscription.subscription_plans.billing_period}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Max établissements :</span>
                      <span className="text-white ml-2">{selectedSubscription.subscription_plans.max_establishments}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Max photos :</span>
                      <span className="text-white ml-2">{selectedSubscription.subscription_plans.max_photos}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubscriptionManager;
