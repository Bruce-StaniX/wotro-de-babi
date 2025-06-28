
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  AlertTriangle, 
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
import { SubscriptionService, ContractViolation } from '@/services/subscriptionService';

const ContractViolationManager = () => {
  const [violations, setViolations] = useState<ContractViolation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedViolation, setSelectedViolation] = useState<ContractViolation | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const [newViolation, setNewViolation] = useState({
    establishment_id: '',
    violation_type: 'non_payment' as ContractViolation['violation_type'],
    severity: 'medium' as ContractViolation['severity'],
    description: ''
  });

  const [resolutionData, setResolutionData] = useState({
    action_taken: '',
    status: 'resolved' as ContractViolation['status']
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const violationsData = await SubscriptionService.getContractViolations();
      setViolations(violationsData);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les violations de contrat.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredViolations = violations.filter(violation =>
    violation.establishment_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    violation.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-500';
      case 'investigating': return 'bg-yellow-500';
      case 'resolved': return 'bg-green-500';
      case 'escalated': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertCircle className="w-4 h-4" />;
      case 'investigating': return <Clock className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      case 'escalated': return <AlertTriangle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'non_payment': return 'Non-paiement';
      case 'content_violation': return 'Violation de contenu';
      case 'terms_breach': return 'Violation des conditions';
      case 'fraud': return 'Fraude';
      default: return type;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F6B800] mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement des violations...</p>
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
              <CardTitle className="text-[#F6B800]">Gestion des Violations de Contrat</CardTitle>
              <p className="text-gray-400">Suivez et gérez les violations contractuelles</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-red-600 text-white hover:bg-red-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Signaler une Violation
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-800 border-gray-700">
                <DialogHeader>
                  <DialogTitle className="text-[#F6B800]">Signaler une Violation de Contrat</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Enregistrez une nouvelle violation contractuelle
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-300">ID Établissement</Label>
                    <Input
                      value={newViolation.establishment_id}
                      onChange={(e) => setNewViolation(prev => ({ ...prev, establishment_id: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="ID de l'établissement"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Type de violation</Label>
                    <Select 
                      value={newViolation.violation_type} 
                      onValueChange={(value) => setNewViolation(prev => ({ ...prev, violation_type: value as ContractViolation['violation_type'] }))}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="non_payment" className="text-white">Non-paiement</SelectItem>
                        <SelectItem value="content_violation" className="text-white">Violation de contenu</SelectItem>
                        <SelectItem value="terms_breach" className="text-white">Violation des conditions</SelectItem>
                        <SelectItem value="fraud" className="text-white">Fraude</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-300">Gravité</Label>
                    <Select 
                      value={newViolation.severity} 
                      onValueChange={(value) => setNewViolation(prev => ({ ...prev, severity: value as ContractViolation['severity'] }))}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="low" className="text-white">Faible</SelectItem>
                        <SelectItem value="medium" className="text-white">Moyenne</SelectItem>
                        <SelectItem value="high" className="text-white">Élevée</SelectItem>
                        <SelectItem value="critical" className="text-white">Critique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-gray-300">Description</Label>
                    <Textarea
                      value={newViolation.description}
                      onChange={(e) => setNewViolation(prev => ({ ...prev, description: e.target.value }))}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Décrivez la violation en détail..."
                      rows={4}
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
                      onClick={handleCreateViolation}
                      className="bg-red-600 hover:bg-red-700 text-white"
                      disabled={!newViolation.establishment_id || !newViolation.description}
                    >
                      Enregistrer
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="flex items-center space-x-2 mt-4">
            <Search className="w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher par établissement ou description..."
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
                <TableHead className="text-gray-300">Type</TableHead>
                <TableHead className="text-gray-300">Gravité</TableHead>
                <TableHead className="text-gray-300">Statut</TableHead>
                <TableHead className="text-gray-300">Date</TableHead>
                <TableHead className="text-gray-300">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredViolations.map((violation) => (
                <TableRow key={violation.id} className="border-gray-700">
                  <TableCell className="text-white font-mono text-sm">
                    {violation.establishment_id}
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {getTypeText(violation.violation_type)}
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getSeverityColor(violation.severity)} text-white`}>
                      {violation.severity.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(violation.status)}
                      <Badge className={`${getStatusColor(violation.status)} text-white`}>
                        {violation.status.toUpperCase()}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-300">
                    {new Date(violation.created_at).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      {violation.status !== 'resolved' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedViolation(violation);
                            setIsResolveDialogOpen(true);
                          }}
                          className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
                          title="Résoudre la violation"
                        >
                          <CheckCircle className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog de résolution */}
      <Dialog open={isResolveDialogOpen} onOpenChange={setIsResolveDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-[#F6B800]">Résoudre la Violation</DialogTitle>
            <DialogDescription className="text-gray-400">
              Décrivez les actions prises pour résoudre cette violation
            </DialogDescription>
          </DialogHeader>
          {selectedViolation && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-700 rounded-lg">
                <h4 className="text-white font-semibold mb-2">Détails de la violation</h4>
                <p className="text-gray-300 text-sm">{selectedViolation.description}</p>
              </div>
              
              <div>
                <Label className="text-gray-300">Nouveau statut</Label>
                <Select 
                  value={resolutionData.status} 
                  onValueChange={(value) => setResolutionData(prev => ({ ...prev, status: value as ContractViolation['status'] }))}
                >
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="investigating" className="text-white">En cours d'investigation</SelectItem>
                    <SelectItem value="resolved" className="text-white">Résolu</SelectItem>
                    <SelectItem value="escalated" className="text-white">Escaladé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="text-gray-300">Actions prises</Label>
                <Textarea
                  value={resolutionData.action_taken}
                  onChange={(e) => setResolutionData(prev => ({ ...prev, action_taken: e.target.value }))}
                  className="bg-gray-700 border-gray-600 text-white"
                  placeholder="Décrivez les actions prises pour résoudre cette violation..."
                  rows={4}
                />
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsResolveDialogOpen(false)}
                  className="border-gray-600 text-gray-300"
                >
                  Annuler
                </Button>
                <Button
                  onClick={handleResolveViolation}
                  className="bg-green-600 hover:bg-green-700 text-white"
                  disabled={!resolutionData.action_taken}
                >
                  Mettre à jour
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ContractViolationManager;
