
import React, { useState, useEffect } from 'react';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EstablishmentEditor from '@/components/admin/EstablishmentEditor';
import AdTestPanel from '@/components/ads/AdTestPanel';
import { AdminCodeSettings } from '@/components/admin/AdminCodeSettings';
import HotelierCodeAdmin from '@/components/admin/HotelierCodeAdmin';
import HotelierAccountManager from '@/components/admin/HotelierAccountManager';
import SubscriptionManager from '@/components/admin/SubscriptionManager';
import ContractViolationManager from '@/components/admin/ContractViolationManager';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RefreshCw, Download, Upload, TestTube, Settings, User, Shield, CreditCard, AlertTriangle } from 'lucide-react';
import { establishmentService } from '@/services/establishmentService';
import { useToast } from '@/hooks/use-toast';

const EstablishmentAdmin = () => {
  const [establishments, setEstablishments] = useState<Hotel[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Charger les données au démarrage
    establishmentService.loadFromLocalStorage();
    setEstablishments(establishmentService.getAllEstablishments());
  }, []);

  const handleReset = () => {
    establishmentService.resetToDefault();
    setEstablishments(establishmentService.getAllEstablishments());
    toast({
      title: "Données réinitialisées",
      description: "Les établissements ont été remis aux valeurs par défaut.",
    });
  };

  const handleExport = () => {
    const data = JSON.stringify(establishments, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'establishments.json';
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: "Export réussi",
      description: "Les données ont été exportées avec succès.",
    });
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        if (Array.isArray(importedData)) {
          // Valider la structure des données
          const validData = importedData.filter(item => 
            item.id && item.name && item.commune && typeof item.pricePerHour === 'number'
          );
          
          if (validData.length > 0) {
            // Remplacer les données actuelles
            localStorage.setItem('wotro_establishments', JSON.stringify(validData));
            establishmentService.loadFromLocalStorage();
            setEstablishments(establishmentService.getAllEstablishments());
            
            toast({
              title: "Import réussi",
              description: `${validData.length} établissement(s) importé(s) avec succès.`,
            });
          }
        }
      } catch (error) {
        toast({
          title: "Erreur d'import",
          description: "Le fichier n'est pas au bon format.",
          variant: "destructive"
        });
      }
    };
    reader.readAsText(file);
    
    // Reset input
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#F6B800] mb-2">
            Administration des Établissements
          </h1>
          <p className="text-gray-400">
            Gérez les établissements, leurs abonnements, violations et paramètres de sécurité
          </p>
        </div>

        <Tabs defaultValue="establishments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-gray-800">
            <TabsTrigger value="establishments" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              Établissements
            </TabsTrigger>
            <TabsTrigger value="subscriptions" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <CreditCard className="w-4 h-4 mr-1" />
              Abonnements
            </TabsTrigger>
            <TabsTrigger value="violations" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <AlertTriangle className="w-4 h-4 mr-1" />
              Violations
            </TabsTrigger>
            <TabsTrigger value="hoteliers" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <User className="w-4 h-4 mr-1" />
              Comptes Hôteliers
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <Settings className="w-4 h-4 mr-1" />
              Paramètres
            </TabsTrigger>
            <TabsTrigger value="hotelier-code" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <Shield className="w-4 h-4 mr-1" />
              Code Hôtelier
            </TabsTrigger>
            <TabsTrigger value="admob" className="text-gray-300 data-[state=active]:text-[#F6B800]">
              <TestTube className="w-4 h-4 mr-1" />
              Test AdMob
            </TabsTrigger>
          </TabsList>

          <TabsContent value="establishments" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Actions rapides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="border-yellow-600 text-yellow-400 hover:bg-yellow-600 hover:text-black"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Réinitialiser aux données par défaut
                  </Button>
                  
                  <Button
                    onClick={handleExport}
                    variant="outline"
                    className="border-green-600 text-green-400 hover:bg-green-600 hover:text-black"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exporter les données
                  </Button>
                  
                  <div className="relative">
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImport}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Button
                      variant="outline"
                      className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-black"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Importer des données
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <EstablishmentEditor
              establishments={establishments}
              onEstablishmentsChange={setEstablishments}
            />
          </TabsContent>

          <TabsContent value="subscriptions">
            <SubscriptionManager />
          </TabsContent>

          <TabsContent value="violations">
            <ContractViolationManager />
          </TabsContent>

          <TabsContent value="hoteliers">
            <HotelierAccountManager />
          </TabsContent>

          <TabsContent value="settings">
            <AdminCodeSettings />
          </TabsContent>

          <TabsContent value="hotelier-code">
            <HotelierCodeAdmin />
          </TabsContent>

          <TabsContent value="admob">
            <AdTestPanel />
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default EstablishmentAdmin;
