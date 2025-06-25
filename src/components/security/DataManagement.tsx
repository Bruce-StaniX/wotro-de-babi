
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  Shield, 
  Download, 
  Trash2, 
  Edit, 
  Eye, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Database
} from 'lucide-react';
import { toast } from 'sonner';

interface UserData {
  id: string;
  nom: string;
  prenoms: string;
  email: string;
  telephone: string;
  dateInscription: Date;
  derniereConnexion: Date;
  donnees: {
    recherches: string[];
    reservations: string[];
    preferences: Record<string, any>;
  };
}

interface DataRequest {
  id: string;
  type: 'export' | 'deletion' | 'rectification';
  status: 'pending' | 'processing' | 'completed' | 'denied';
  dateCreation: Date;
  dateTraitement?: Date;
  motif?: string;
}

const DataManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userData, setUserData] = useState<UserData>({
    id: 'user_123',
    nom: 'KOUAME',
    prenoms: 'Jean Baptiste',
    email: 'jean.kouame@email.com',
    telephone: '+225 01 02 03 04 05',
    dateInscription: new Date('2024-01-15'),
    derniereConnexion: new Date(),
    donnees: {
      recherches: ['Cocody', 'Marcory', 'Yopougon'],
      reservations: ['res_001', 'res_002'],
      preferences: {
        notifications: true,
        newsletter: false,
        recommendations: true
      }
    }
  });

  const [dataRequests, setDataRequests] = useState<DataRequest[]>([
    {
      id: 'req_001',
      type: 'export',
      status: 'completed',
      dateCreation: new Date('2024-01-10'),
      dateTraitement: new Date('2024-01-12')
    }
  ]);

  const [preferences, setPreferences] = useState({
    notifications: true,
    newsletter: false,
    recommendations: true,
    analytics: false,
    marketing: false
  });

  const handleExportData = async () => {
    toast.loading('Préparation de l\'export...');
    
    // Simulation de l'export
    setTimeout(() => {
      const dataToExport = {
        informations_personnelles: {
          nom: userData.nom,
          prenoms: userData.prenoms,
          email: userData.email,
          telephone: userData.telephone,
          date_inscription: userData.dateInscription,
          derniere_connexion: userData.derniereConnexion
        },
        historique_activite: {
          recherches: userData.donnees.recherches,
          reservations: userData.donnees.reservations,
          preferences: userData.donnees.preferences
        },
        date_export: new Date(),
        format: 'JSON'
      };

      const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
        type: 'application/json'
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wotro_donnees_${userData.id}_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Données exportées avec succès');
      
      // Ajouter la demande à l'historique
      const newRequest: DataRequest = {
        id: `req_${Date.now()}`,
        type: 'export',
        status: 'completed',
        dateCreation: new Date(),
        dateTraitement: new Date()
      };
      setDataRequests([...dataRequests, newRequest]);
    }, 2000);
  };

  const handleRequestDeletion = async () => {
    const confirmDeletion = window.confirm(
      'Êtes-vous sûr de vouloir supprimer définitivement toutes vos données ? Cette action est irréversible.'
    );

    if (!confirmDeletion) return;

    toast.loading('Demande de suppression en cours...');
    
    setTimeout(() => {
      const newRequest: DataRequest = {
        id: `req_${Date.now()}`,
        type: 'deletion',
        status: 'pending',
        dateCreation: new Date()
      };
      setDataRequests([...dataRequests, newRequest]);
      toast.success('Demande de suppression enregistrée. Traitement sous 72h.');
    }, 1000);
  };

  const handleUpdateData = (field: string, value: any) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }));
    toast.success('Données mises à jour');
  };

  const handlePreferenceChange = (key: string, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
    toast.success('Préférences mises à jour');
  };

  const getStatusBadge = (status: DataRequest['status']) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-600', text: 'En attente' },
      processing: { color: 'bg-blue-600', text: 'En cours' },
      completed: { color: 'bg-green-600', text: 'Terminé' },
      denied: { color: 'bg-red-600', text: 'Refusé' }
    };

    const config = statusConfig[status];
    return (
      <Badge className={`${config.color} text-white`}>
        {config.text}
      </Badge>
    );
  };

  const getTypeLabel = (type: DataRequest['type']) => {
    const typeLabels = {
      export: 'Export des données',
      deletion: 'Suppression des données',
      rectification: 'Rectification des données'
    };
    return typeLabels[type];
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-[#F6B800] flex items-center gap-2">
            <Shield className="w-6 h-6" />
            Gestion de vos données personnelles
          </CardTitle>
          <p className="text-gray-400">
            Conformément à la loi ivoirienne 2013-450, vous disposez de droits sur vos données personnelles
          </p>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-6 bg-gray-700">
              <TabsTrigger 
                value="overview"
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <Eye className="w-4 h-4 mr-2" />
                Aperçu
              </TabsTrigger>
              <TabsTrigger 
                value="export"
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </TabsTrigger>
              <TabsTrigger 
                value="modify"
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </TabsTrigger>
              <TabsTrigger 
                value="delete"
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Supprimer
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gray-700 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-lg text-[#F6B800]">Informations personnelles</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p><strong>Nom:</strong> {userData.nom}</p>
                    <p><strong>Prénoms:</strong> {userData.prenoms}</p>
                    <p><strong>Email:</strong> {userData.email}</p>
                    <p><strong>Téléphone:</strong> {userData.telephone}</p>
                    <p><strong>Inscription:</strong> {userData.dateInscription.toLocaleDateString('fr-FR')}</p>
                    <p><strong>Dernière connexion:</strong> {userData.derniereConnexion.toLocaleDateString('fr-FR')}</p>
                  </CardContent>
                </Card>

                <Card className="bg-gray-700 border-gray-600">
                  <CardHeader>
                    <CardTitle className="text-lg text-[#F6B800]">Activité</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p><strong>Recherches:</strong> {userData.donnees.recherches.length}</p>
                    <p><strong>Réservations:</strong> {userData.donnees.reservations.length}</p>
                    <p><strong>Préférences:</strong> {Object.keys(userData.donnees.preferences).length}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gray-700 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-lg text-[#F6B800]">Historique des demandes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dataRequests.map((request) => (
                      <div key={request.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <div>
                          <p className="font-medium">{getTypeLabel(request.type)}</p>
                          <p className="text-sm text-gray-400">
                            Demandé le {request.dateCreation.toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                        <div className="text-right">
                          {getStatusBadge(request.status)}
                          {request.dateTraitement && (
                            <p className="text-sm text-gray-400 mt-1">
                              Traité le {request.dateTraitement.toLocaleDateString('fr-FR')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="export" className="space-y-6">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-lg text-[#F6B800]">Exporter vos données</CardTitle>
                  <p className="text-gray-400">
                    Téléchargez une copie de toutes vos données personnelles au format JSON
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm text-gray-300">
                    <p>• Informations personnelles (nom, email, téléphone)</p>
                    <p>• Historique des recherches</p>
                    <p>• Historique des réservations</p>
                    <p>• Préférences et paramètres</p>
                  </div>
                  
                  <Button
                    onClick={handleExportData}
                    className="w-full bg-[#F6B800] text-black hover:bg-[#E5A500]"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger mes données
                  </Button>

                  <div className="flex items-start gap-2 text-sm text-gray-400 bg-gray-800 p-4 rounded-lg">
                    <CheckCircle className="w-4 h-4 mt-0.5 text-green-500" />
                    <div>
                      <p className="font-medium">Export sécurisé</p>
                      <p>Vos données sont exportées directement depuis votre navigateur. Aucune transmission sur le réseau.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="modify" className="space-y-6">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-lg text-[#F6B800]">Modifier vos informations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nom" className="text-gray-300">Nom</Label>
                      <Input
                        id="nom"
                        value={userData.nom}
                        onChange={(e) => handleUpdateData('nom', e.target.value)}
                        className="bg-gray-800 border-gray-600 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="prenoms" className="text-gray-300">Prénoms</Label>
                      <Input
                        id="prenoms"
                        value={userData.prenoms}
                        onChange={(e) => handleUpdateData('prenoms', e.target.value)}
                        className="bg-gray-800 border-gray-600 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-300">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userData.email}
                      onChange={(e) => handleUpdateData('email', e.target.value)}
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="telephone" className="text-gray-300">Téléphone</Label>
                    <Input
                      id="telephone"
                      value={userData.telephone}
                      onChange={(e) => handleUpdateData('telephone', e.target.value)}
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-lg text-[#F6B800]">Préférences de confidentialité</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(preferences).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium capitalize">{key.replace('_', ' ')}</p>
                        <p className="text-sm text-gray-400">
                          {key === 'notifications' && 'Recevoir des notifications push'}
                          {key === 'newsletter' && 'Recevoir la newsletter'}
                          {key === 'recommendations' && 'Recevoir des recommandations personnalisées'}
                          {key === 'analytics' && 'Permettre l\'analyse de votre utilisation'}
                          {key === 'marketing' && 'Autoriser l\'utilisation pour le marketing'}
                        </p>
                      </div>
                      <Switch
                        checked={value}
                        onCheckedChange={(checked) => handlePreferenceChange(key, checked)}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="delete" className="space-y-6">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader>
                  <CardTitle className="text-lg text-red-400">Supprimer vos données</CardTitle>
                  <p className="text-gray-400">
                    Demander la suppression définitive de toutes vos données personnelles
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-2 text-sm text-gray-300 bg-red-900/20 p-4 rounded-lg border border-red-800">
                    <AlertTriangle className="w-4 h-4 mt-0.5 text-red-500" />
                    <div>
                      <p className="font-medium">Attention - Action irréversible</p>
                      <p>La suppression de vos données entraînera :</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Suppression définitive de votre compte</li>
                        <li>Perte de tout l'historique des réservations</li>
                        <li>Suppression des préférences et paramètres</li>
                        <li>Impossibilité de récupérer les données</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-300">
                    <p><strong>Délai de traitement :</strong> 72 heures maximum</p>
                    <p><strong>Données conservées :</strong> Uniquement les données requises par la loi (facturation, etc.)</p>
                    <p><strong>Confirmation :</strong> Un email de confirmation vous sera envoyé</p>
                  </div>

                  <Button
                    onClick={handleRequestDeletion}
                    variant="destructive"
                    className="w-full bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Demander la suppression de mes données
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataManagement;
