import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import {
  CreditCard,
  Download,
  Receipt,
  AlertCircle,
  CheckCircle,
  Calendar,
  DollarSign,
  FileText,
  Settings,
  Plus,
  Eye,
  Mail,
  Bell,
  Clock,
  Shield
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AddPaymentMethodDialog from './AddPaymentMethodDialog';

const BillingManager = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [addPaymentMethodOpen, setAddPaymentMethodOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportPeriod, setExportPeriod] = useState('current');
  const [exportData, setExportData] = useState({
    invoices: true,
    payments: true,
    billingInfo: false,
    summary: true
  });
  const [settings, setSettings] = useState({
    autoPayment: true,
    emailNotifications: true,
    smsNotifications: false,
    invoiceReminders: true,
    billingFrequency: 'monthly',
    currency: 'FCFA',
    taxIncluded: true,
    lateFees: true,
    reminderDays: 3
  });
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'card', brand: 'Visa', last4: '4242', expiry: '12/25', isDefault: true },
    { id: 2, type: 'card', brand: 'Mastercard', last4: '5555', expiry: '10/26', isDefault: false }
  ]);

  // État pour les informations de facturation
  const [billingInfo, setBillingInfo] = useState({
    companyName: 'Hôtel Paradise',
    email: 'contact@hotelparadise.ci',
    phone: '+225 01 23 45 67 89',
    address: 'Rue des Palmiers, Cocody',
    city: 'Abidjan',
    postalCode: '01 BP 1234',
    country: 'ci',
    taxId: 'CI-123456789'
  });

  const [originalBillingInfo, setOriginalBillingInfo] = useState({
    companyName: 'Hôtel Paradise',
    email: 'contact@hotelparadise.ci',
    phone: '+225 01 23 45 67 89',
    address: 'Rue des Palmiers, Cocody',
    city: 'Abidjan',
    postalCode: '01 BP 1234',
    country: 'ci',
    taxId: 'CI-123456789'
  });

  const { toast } = useToast();

  // Mock data for demonstration
  const currentInvoice = {
    id: 'INV-2024-006',
    period: 'Juin 2024',
    amount: 25000,
    status: 'pending',
    dueDate: '2024-07-01',
    items: [
      { description: 'Abonnement Premium', quantity: 1, price: 25000 }
    ]
  };

  const invoiceHistory = [
    { id: 'INV-2024-006', date: '2024-06-01', period: 'Juin 2024', amount: 25000, status: 'pending' },
    { id: 'INV-2024-005', date: '2024-05-01', period: 'Mai 2024', amount: 25000, status: 'paid' },
    { id: 'INV-2024-004', date: '2024-04-01', period: 'Avril 2024', amount: 25000, status: 'paid' },
    { id: 'INV-2024-003', date: '2024-03-01', period: 'Mars 2024', amount: 25000, status: 'failed' },
    { id: 'INV-2024-002', date: '2024-02-01', period: 'Février 2024', amount: 25000, status: 'paid' },
    { id: 'INV-2024-001', date: '2024-01-01', period: 'Janvier 2024', amount: 25000, status: 'paid' }
  ];

  const handleDownloadInvoice = (invoiceId: string) => {
    toast({
      title: "Téléchargement en cours",
      description: `Facture ${invoiceId} en cours de téléchargement...`,
    });
  };

  const handleSendInvoice = (invoiceId: string) => {
    toast({
      title: "Facture envoyée",
      description: `Facture ${invoiceId} envoyée par email`,
    });
  };

  const handlePayInvoice = (invoiceId: string) => {
    toast({
      title: "Redirection vers le paiement",
      description: "Vous allez être redirigé vers la page de paiement",
    });
  };

  const handleSettingsChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    toast({
      title: "Paramètre mis à jour",
      description: "Vos préférences ont été enregistrées",
    });
  };

  const handlePaymentMethodAdded = (newPaymentMethod: any) => {
    setPaymentMethods(prev => [...prev, newPaymentMethod]);
  };

  const handleSetDefaultPaymentMethod = (methodId: number) => {
    setPaymentMethods(prev => 
      prev.map(method => ({
        ...method,
        isDefault: method.id === methodId
      }))
    );
    toast({
      title: "Moyen de paiement par défaut mis à jour",
      description: "Ce moyen de paiement sera utilisé par défaut",
    });
  };

  const handleRemovePaymentMethod = (methodId: number) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== methodId));
    toast({
      title: "Moyen de paiement supprimé",
      description: "Le moyen de paiement a été retiré de votre compte",
    });
  };

  // Nouvelles fonctions pour gérer les informations de facturation
  const handleBillingInfoChange = (field: string, value: string) => {
    setBillingInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCancelBillingChanges = () => {
    setBillingInfo({ ...originalBillingInfo });
    toast({
      title: "Modifications annulées",
      description: "Les modifications ont été annulées",
    });
  };

  const handleSaveBillingInfo = () => {
    // Validation simple
    if (!billingInfo.companyName.trim() || !billingInfo.email.trim()) {
      toast({
        title: "Erreur de validation",
        description: "Le nom de l'entreprise et l'email sont obligatoires",
        variant: "destructive",
      });
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(billingInfo.email)) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez saisir une adresse email valide",
        variant: "destructive",
      });
      return;
    }

    // Simulation de la sauvegarde
    setOriginalBillingInfo({ ...billingInfo });
    toast({
      title: "Informations sauvegardées",
      description: "Vos informations de facturation ont été mises à jour avec succès",
    });
  };

  // Fonction pour vérifier s'il y a des modifications
  const hasUnsavedChanges = () => {
    return JSON.stringify(billingInfo) !== JSON.stringify(originalBillingInfo);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500 text-white">Payé</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500 text-white">En attente</Badge>;
      case 'failed':
        return <Badge className="bg-red-500 text-white">Échec</Badge>;
      case 'overdue':
        return <Badge className="bg-red-600 text-white">En retard</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPaymentMethodIcon = (brand: string) => {
    return <CreditCard className="w-4 h-4" />;
  };

  const handleExport = () => {
    const selectedData = Object.entries(exportData)
      .filter(([_, selected]) => selected)
      .map(([key, _]) => key);

    if (selectedData.length === 0) {
      toast({
        title: "Erreur d'export",
        description: "Veuillez sélectionner au moins un type de données à exporter",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Export en cours",
      description: `Export ${exportFormat.toUpperCase()} des données de facturation en cours...`,
    });

    setTimeout(() => {
      toast({
        title: "Export terminé",
        description: `Les données ont été exportées au format ${exportFormat.toUpperCase()}`,
      });
      setExportDialogOpen(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Facturation</h2>
          <p className="text-gray-400">Gérez vos factures et moyens de paiement</p>
        </div>
        <div className="flex items-center space-x-3">
          <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-gray-600 text-gray-300">
                <Settings className="w-4 h-4 mr-2" />
                Paramètres
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] max-w-2xl max-h-[90vh] overflow-y-auto z-50">
              <DialogHeader>
                <DialogTitle className="text-[#F6B800] flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Paramètres de Facturation
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Configurez vos préférences de facturation et de notification
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                {/* Paiement automatique */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#F6B800] flex items-center">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Paiement
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Paiement automatique</Label>
                      <p className="text-sm text-gray-400">Débiter automatiquement le moyen de paiement par défaut</p>
                    </div>
                    <Switch
                      checked={settings.autoPayment}
                      onCheckedChange={(checked) => handleSettingsChange('autoPayment', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Frais de retard</Label>
                      <p className="text-sm text-gray-400">Appliquer des frais en cas de retard de paiement</p>
                    </div>
                    <Switch
                      checked={settings.lateFees}
                      onCheckedChange={(checked) => handleSettingsChange('lateFees', checked)}
                    />
                  </div>
                </div>

                {/* Notifications */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#F6B800] flex items-center">
                    <Bell className="w-4 h-4 mr-2" />
                    Notifications
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Notifications par email</Label>
                      <p className="text-sm text-gray-400">Recevoir les factures et rappels par email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingsChange('emailNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Notifications par SMS</Label>
                      <p className="text-sm text-gray-400">Recevoir les alertes importantes par SMS</p>
                    </div>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => handleSettingsChange('smsNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Rappels de facture</Label>
                      <p className="text-sm text-gray-400">Recevoir des rappels avant l'échéance</p>
                    </div>
                    <Switch
                      checked={settings.invoiceReminders}
                      onCheckedChange={(checked) => handleSettingsChange('invoiceReminders', checked)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Rappel (jours avant)</Label>
                      <Select value={settings.reminderDays.toString()} onValueChange={(value) => handleSettingsChange('reminderDays', parseInt(value))}>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700 z-50">
                          <SelectItem value="1">1 jour</SelectItem>
                          <SelectItem value="3">3 jours</SelectItem>
                          <SelectItem value="7">7 jours</SelectItem>
                          <SelectItem value="14">14 jours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Préférences de facturation */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#F6B800] flex items-center">
                    <FileText className="w-4 h-4 mr-2" />
                    Préférences
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Fréquence de facturation</Label>
                      <Select value={settings.billingFrequency} onValueChange={(value) => handleSettingsChange('billingFrequency', value)}>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700 z-50">
                          <SelectItem value="monthly">Mensuelle</SelectItem>
                          <SelectItem value="quarterly">Trimestrielle</SelectItem>
                          <SelectItem value="yearly">Annuelle</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-gray-300">Devise</Label>
                      <Select value={settings.currency} onValueChange={(value) => handleSettingsChange('currency', value)}>
                        <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700 z-50">
                          <SelectItem value="FCFA">FCFA</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-gray-300">Taxes incluses</Label>
                      <p className="text-sm text-gray-400">Afficher les prix TTC sur les factures</p>
                    </div>
                    <Switch
                      checked={settings.taxIncluded}
                      onCheckedChange={(checked) => handleSettingsChange('taxIncluded', checked)}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
                  <Button 
                    variant="outline" 
                    className="border-gray-600 text-gray-300"
                    onClick={() => setSettingsOpen(false)}
                  >
                    Fermer
                  </Button>
                  <Button 
                    className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                    onClick={() => {
                      toast({
                        title: "Paramètres sauvegardés",
                        description: "Vos préférences de facturation ont été mises à jour",
                      });
                      setSettingsOpen(false);
                    }}
                  >
                    Sauvegarder
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-800 border-gray-700 text-[#FFF8F0] max-w-lg z-[100]">
              <DialogHeader>
                <DialogTitle className="text-[#F6B800] flex items-center">
                  <Download className="w-5 h-5 mr-2" />
                  Exporter les Données
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Sélectionnez les données à exporter et le format souhaité
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                {/* Format d'export */}
                <div className="space-y-2">
                  <Label className="text-gray-300">Format d'export</Label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700 z-[110]">
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Période d'export */}
                <div className="space-y-2">
                  <Label className="text-gray-300">Période</Label>
                  <Select value={exportPeriod} onValueChange={setExportPeriod}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700 z-[110]">
                      <SelectItem value="current">Mois en cours</SelectItem>
                      <SelectItem value="last-month">Mois dernier</SelectItem>
                      <SelectItem value="quarter">Trimestre en cours</SelectItem>
                      <SelectItem value="year">Année en cours</SelectItem>
                      <SelectItem value="all">Toutes les données</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Données à exporter */}
                <div className="space-y-4">
                  <Label className="text-gray-300">Données à inclure</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Factures</Label>
                        <p className="text-sm text-gray-400">Historique des factures</p>
                      </div>
                      <Switch
                        checked={exportData.invoices}
                        onCheckedChange={(checked) => 
                          setExportData(prev => ({ ...prev, invoices: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Paiements</Label>
                        <p className="text-sm text-gray-400">Historique des paiements</p>
                      </div>
                      <Switch
                        checked={exportData.payments}
                        onCheckedChange={(checked) => 
                          setExportData(prev => ({ ...prev, payments: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Résumé financier</Label>
                        <p className="text-sm text-gray-400">Totaux et statistiques</p>
                      </div>
                      <Switch
                        checked={exportData.summary}
                        onCheckedChange={(checked) => 
                          setExportData(prev => ({ ...prev, summary: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-gray-300">Informations de facturation</Label>
                        <p className="text-sm text-gray-400">Coordonnées et paramètres</p>
                      </div>
                      <Switch
                        checked={exportData.billingInfo}
                        onCheckedChange={(checked) => 
                          setExportData(prev => ({ ...prev, billingInfo: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
                  <Button 
                    variant="outline" 
                    className="border-gray-600 text-gray-300"
                    onClick={() => setExportDialogOpen(false)}
                  >
                    Annuler
                  </Button>
                  <Button 
                    className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                    onClick={handleExport}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exporter
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 bg-gray-800">
          <TabsTrigger value="overview" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Receipt className="w-4 h-4 mr-2" />
            Vue d'ensemble
          </TabsTrigger>
          <TabsTrigger value="invoices" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <FileText className="w-4 h-4 mr-2" />
            Factures
          </TabsTrigger>
          <TabsTrigger value="payments" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <CreditCard className="w-4 h-4 mr-2" />
            Moyens de paiement
          </TabsTrigger>
          <TabsTrigger value="billing-info" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Settings className="w-4 h-4 mr-2" />
            Informations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Facture courante */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800] flex items-center">
                <Receipt className="w-5 h-5 mr-2" />
                Facture Courante
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-semibold text-[#FFF8F0]">{currentInvoice.id}</span>
                    {getStatusBadge(currentInvoice.status)}
                  </div>
                  <p className="text-gray-400">{currentInvoice.period}</p>
                  <p className="text-2xl font-bold text-[#F6B800]">
                    {currentInvoice.amount.toLocaleString()} FCFA
                  </p>
                  <p className="text-sm text-gray-400">
                    Échéance: {new Date(currentInvoice.dueDate).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div className="flex flex-col space-y-2">
                  <Button 
                    className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                    onClick={() => handlePayInvoice(currentInvoice.id)}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Payer maintenant
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gray-600 text-gray-300"
                    onClick={() => handleDownloadInvoice(currentInvoice.id)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Résumé de facturation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total payé (2024)</p>
                    <p className="text-2xl font-bold text-green-400">125,000 FCFA</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">En attente</p>
                    <p className="text-2xl font-bold text-yellow-400">25,000 FCFA</p>
                  </div>
                  <Calendar className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Prochaine facture</p>
                    <p className="text-2xl font-bold text-[#F6B800]">01 Juil</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-[#F6B800]" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800] flex items-center justify-between">
                <span className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Historique des Factures
                </span>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-48 bg-gray-700 border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">Période courante</SelectItem>
                    <SelectItem value="2024">Année 2024</SelectItem>
                    <SelectItem value="2023">Année 2023</SelectItem>
                    <SelectItem value="all">Toutes les factures</SelectItem>
                  </SelectContent>
                </Select>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-400">Facture</TableHead>
                    <TableHead className="text-gray-400">Période</TableHead>
                    <TableHead className="text-gray-400">Montant</TableHead>
                    <TableHead className="text-gray-400">Statut</TableHead>
                    <TableHead className="text-gray-400">Date</TableHead>
                    <TableHead className="text-gray-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoiceHistory.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium text-[#FFF8F0]">{invoice.id}</TableCell>
                      <TableCell className="text-gray-300">{invoice.period}</TableCell>
                      <TableCell className="text-[#F6B800] font-semibold">
                        {invoice.amount.toLocaleString()} FCFA
                      </TableCell>
                      <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                      <TableCell className="text-gray-300">
                        {new Date(invoice.date).toLocaleDateString('fr-FR')}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadInvoice(invoice.id)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSendInvoice(invoice.id)}
                          >
                            <Mail className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800] flex items-center justify-between">
                <span className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Moyens de Paiement
                </span>
                <Button 
                  className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                  onClick={() => setAddPaymentMethodOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    {getPaymentMethodIcon(method.brand)}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-[#FFF8F0]">
                          {method.brand} •••• {method.last4}
                        </span>
                        {method.isDefault && (
                          <Badge className="bg-[#F6B800] text-black">Défaut</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">Expire le {method.expiry}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!method.isDefault && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-600 text-gray-300"
                        onClick={() => handleSetDefaultPaymentMethod(method.id)}
                      >
                        Par défaut
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                      onClick={() => handleRemovePaymentMethod(method.id)}
                    >
                      Supprimer
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing-info" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800] flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Informations de Facturation
                {hasUnsavedChanges() && (
                  <Badge variant="outline" className="ml-2 text-yellow-400 border-yellow-400">
                    Modifications non sauvegardées
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-gray-300">
                    Nom de l'entreprise <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="companyName"
                    value={billingInfo.companyName}
                    onChange={(e) => handleBillingInfoChange('companyName', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-300">
                    Email <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={billingInfo.email}
                    onChange={(e) => handleBillingInfoChange('email', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-300">Téléphone</Label>
                  <Input
                    id="phone"
                    value={billingInfo.phone}
                    onChange={(e) => handleBillingInfoChange('phone', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxId" className="text-gray-300">Numéro fiscal</Label>
                  <Input
                    id="taxId"
                    value={billingInfo.taxId}
                    onChange={(e) => handleBillingInfoChange('taxId', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address" className="text-gray-300">Adresse</Label>
                <Input
                  id="address"
                  value={billingInfo.address}
                  onChange={(e) => handleBillingInfoChange('address', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-gray-300">Ville</Label>
                  <Input
                    id="city"
                    value={billingInfo.city}
                    onChange={(e) => handleBillingInfoChange('city', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode" className="text-gray-300">Code postal</Label>
                  <Input
                    id="postalCode"
                    value={billingInfo.postalCode}
                    onChange={(e) => handleBillingInfoChange('postalCode', e.target.value)}
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country" className="text-gray-300">Pays</Label>
                  <Select value={billingInfo.country} onValueChange={(value) => handleBillingInfoChange('country', value)}>
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-[#FFF8F0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ci">Côte d'Ivoire</SelectItem>
                      <SelectItem value="sn">Sénégal</SelectItem>
                      <SelectItem value="ml">Mali</SelectItem>
                      <SelectItem value="bf">Burkina Faso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button 
                  variant="outline" 
                  className="border-gray-600 text-gray-300"
                  onClick={handleCancelBillingChanges}
                  disabled={!hasUnsavedChanges()}
                >
                  Annuler
                </Button>
                <Button 
                  className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                  onClick={handleSaveBillingInfo}
                  disabled={!hasUnsavedChanges()}
                >
                  Enregistrer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AddPaymentMethodDialog
        open={addPaymentMethodOpen}
        onOpenChange={setAddPaymentMethodOpen}
        onPaymentMethodAdded={handlePaymentMethodAdded}
      />
    </div>
  );
};

export default BillingManager;
