
import React, { useState, useEffect } from 'react';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EstablishmentAdminHeader from '@/components/admin/EstablishmentAdminHeader';
import EstablishmentAdminTabs from '@/components/admin/EstablishmentAdminTabs';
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
        <EstablishmentAdminHeader
          title="Administration des Établissements"
          description="Gérez les établissements, leurs abonnements, violations et paramètres de sécurité"
        />

        <EstablishmentAdminTabs
          establishments={establishments}
          onEstablishmentsChange={setEstablishments}
          onReset={handleReset}
          onExport={handleExport}
          onImport={handleImport}
        />
      </div>

      <Footer />
    </div>
  );
};

export default EstablishmentAdmin;
