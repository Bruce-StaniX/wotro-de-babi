
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  SubscriptionService, 
  ContractViolation,
  CreateViolationData 
} from '@/services/subscriptionService';
import ViolationHeader from './violation/ViolationHeader';
import CreateViolationForm from './violation/CreateViolationForm';
import ViolationTable from './violation/ViolationTable';
import ResolutionDialog from './violation/ResolutionDialog';
import ViolationLoadingSpinner from './violation/ViolationLoadingSpinner';
import SubscriptionTestData from './subscription/SubscriptionTestData';

const ContractViolationManager = () => {
  const [violations, setViolations] = useState<ContractViolation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedViolation, setSelectedViolation] = useState<ContractViolation | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [newViolation, setNewViolation] = useState<CreateViolationData>({
    establishment_id: '',
    violation_type: 'non_payment',
    severity: 'medium',
    description: ''
  });

  const [resolutionData, setResolutionData] = useState({
    action_taken: '',
    status: 'resolved' as ContractViolation['status']
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const violationsData = await SubscriptionService.getContractViolations();
      setViolations(violationsData);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger les violations de contrat.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateViolation = async () => {
    try {
      await SubscriptionService.createViolation(newViolation);
      await loadData();
      setIsCreateDialogOpen(false);
      setNewViolation({
        establishment_id: '',
        violation_type: 'non_payment',
        severity: 'medium',
        description: ''
      });
      toast({
        title: "Violation enregistrée",
        description: "La violation de contrat a été enregistrée avec succès.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer la violation.",
        variant: "destructive"
      });
    }
  };

  const handleResolveViolation = async () => {
    if (!selectedViolation) return;
    try {
      await SubscriptionService.updateViolationStatus(
        selectedViolation.id, 
        resolutionData.status, 
        resolutionData.action_taken
      );
      await loadData();
      setIsResolveDialogOpen(false);
      setResolutionData({ action_taken: '', status: 'resolved' });
      toast({
        title: "Violation mise à jour",
        description: "Le statut de la violation a été mis à jour.",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour la violation.",
        variant: "destructive"
      });
    }
  };

  const handleResolveClick = (violation: ContractViolation) => {
    setSelectedViolation(violation);
    setIsResolveDialogOpen(true);
  };

  const filteredViolations = violations.filter(violation =>
    violation.establishment_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    violation.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <ViolationLoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <div className="text-white">
        <h2 className="text-2xl font-bold text-[#F6B800] mb-2">Gestion des Violations de Contrat</h2>
        <p className="text-gray-300 mb-6">
          Suivez et gérez les violations contractuelles des établissements.
        </p>
      </div>

      <SubscriptionTestData />

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <ViolationHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            isCreateDialogOpen={isCreateDialogOpen}
            onCreateDialogChange={setIsCreateDialogOpen}
          >
            <CreateViolationForm
              violation={newViolation}
              onViolationChange={setNewViolation}
              onSubmit={handleCreateViolation}
              onCancel={() => setIsCreateDialogOpen(false)}
            />
          </ViolationHeader>
        </CardHeader>

        <CardContent>
          <ViolationTable
            violations={filteredViolations}
            onResolveViolation={handleResolveClick}
          />

          {filteredViolations.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-400">
                {violations.length === 0 
                  ? "Aucune violation trouvée. Utilisez le bouton ci-dessus pour ajouter des données de test."
                  : "Aucune violation trouvée avec ces critères de recherche."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <ResolutionDialog
        isOpen={isResolveDialogOpen}
        onOpenChange={setIsResolveDialogOpen}
        violation={selectedViolation}
        resolutionData={resolutionData}
        onResolutionDataChange={setResolutionData}
        onSubmit={handleResolveViolation}
      />
    </div>
  );
};

export default ContractViolationManager;
