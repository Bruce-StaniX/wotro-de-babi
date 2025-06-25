
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Camera, 
  Upload, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  FileText,
  Eye,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';

interface AgeVerificationProps {
  onVerified: (verified: boolean, method: 'ocr' | 'attestation') => void;
  onError: (error: string) => void;
}

interface CNIData {
  nom: string;
  prenoms: string;
  dateNaissance: Date;
  numeroIdentite: string;
  validite: Date;
  age: number;
}

const AgeVerification: React.FC<AgeVerificationProps> = ({ onVerified, onError }) => {
  const [activeTab, setActiveTab] = useState<'ocr' | 'attestation'>('ocr');
  const [isProcessing, setIsProcessing] = useState(false);
  const [ocrResult, setOcrResult] = useState<CNIData | null>(null);
  const [attestationData, setAttestationData] = useState({
    nom: '',
    prenoms: '',
    dateNaissance: '',
    accepte: false,
    signature: false
  });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulation OCR - À remplacer par vraie implémentation
  const processOCR = async (file: File): Promise<CNIData> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulation de données extraites
        const mockData: CNIData = {
          nom: 'KOUAME',
          prenoms: 'Jean Baptiste',
          dateNaissance: new Date('1990-05-15'),
          numeroIdentite: 'CI123456789',
          validite: new Date('2028-12-31'),
          age: 33
        };
        
        if (Math.random() > 0.1) { // 90% de succès
          resolve(mockData);
        } else {
          reject(new Error('Impossible de lire la carte d\'identité'));
        }
      }, 2000);
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Le fichier ne doit pas dépasser 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Veuillez sélectionner une image');
        return;
      }
      
      setUploadedFile(file);
      toast.success('Image sélectionnée avec succès');
    }
  };

  const handleOCRProcess = async () => {
    if (!uploadedFile) {
      toast.error('Veuillez sélectionner une image de votre CNI');
      return;
    }

    setIsProcessing(true);
    try {
      const result = await processOCR(uploadedFile);
      setOcrResult(result);
      
      if (result.age >= 18) {
        toast.success('Vérification réussie - Vous êtes majeur(e)');
        onVerified(true, 'ocr');
      } else {
        toast.error('Vous devez être âgé(e) d\'au moins 18 ans');
        onVerified(false, 'ocr');
      }
    } catch (error) {
      toast.error('Erreur lors de la lecture de la CNI');
      onError(error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAttestationSubmit = () => {
    if (!attestationData.nom || !attestationData.prenoms || !attestationData.dateNaissance) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!attestationData.accepte || !attestationData.signature) {
      toast.error('Veuillez accepter les conditions et signer');
      return;
    }

    const birthDate = new Date(attestationData.dateNaissance);
    const today = new Date();
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }

    if (calculatedAge >= 18) {
      toast.success('Auto-attestation acceptée');
      onVerified(true, 'attestation');
    } else {
      toast.error('Vous devez être âgé(e) d\'au moins 18 ans');
      onVerified(false, 'attestation');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-[#F6B800] flex items-center justify-center gap-2">
            <Shield className="w-6 h-6" />
            Vérification d'Âge
          </CardTitle>
          <p className="text-gray-400 mt-2">
            Vous devez être âgé(e) d'au moins 18 ans pour utiliser cette application
          </p>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'ocr' | 'attestation')}>
            <TabsList className="grid grid-cols-2 mb-6 bg-gray-700">
              <TabsTrigger 
                value="ocr" 
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <Camera className="w-4 h-4 mr-2" />
                Scan CNI
              </TabsTrigger>
              <TabsTrigger 
                value="attestation"
                className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black"
              >
                <FileText className="w-4 h-4 mr-2" />
                Déclaration
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ocr" className="space-y-6">
              <div className="text-center space-y-4">
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 hover:border-[#F6B800] transition-colors">
                  {uploadedFile ? (
                    <div className="space-y-4">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                      <p className="text-gray-300">Fichier sélectionné: {uploadedFile.name}</p>
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        variant="outline"
                        className="border-gray-600"
                      >
                        Changer d'image
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <p className="text-gray-400">Cliquez pour sélectionner une photo de votre CNI</p>
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-[#F6B800] text-black hover:bg-[#E5A500]"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Sélectionner une image
                      </Button>
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {uploadedFile && (
                  <Button
                    onClick={handleOCRProcess}
                    disabled={isProcessing}
                    className="w-full bg-[#F6B800] text-black hover:bg-[#E5A500]"
                  >
                    {isProcessing ? (
                      <>
                        <Eye className="w-4 h-4 mr-2 animate-spin" />
                        Lecture en cours...
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 mr-2" />
                        Analyser la CNI
                      </>
                    )}
                  </Button>
                )}

                {ocrResult && (
                  <Card className="bg-gray-700 border-gray-600 text-left">
                    <CardHeader>
                      <CardTitle className="text-sm text-[#F6B800]">Informations extraites</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p><strong>Nom:</strong> {ocrResult.nom}</p>
                      <p><strong>Prénoms:</strong> {ocrResult.prenoms}</p>
                      <p><strong>Date de naissance:</strong> {ocrResult.dateNaissance.toLocaleDateString('fr-FR')}</p>
                      <p><strong>Âge:</strong> {ocrResult.age} ans</p>
                      <div className="pt-2">
                        <Badge 
                          variant={ocrResult.age >= 18 ? "default" : "destructive"}
                          className={ocrResult.age >= 18 ? "bg-green-600" : ""}
                        >
                          {ocrResult.age >= 18 ? "Majeur(e)" : "Mineur(e)"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex items-start gap-2 text-sm text-gray-400 bg-gray-700 p-4 rounded-lg">
                  <AlertTriangle className="w-4 h-4 mt-0.5 text-yellow-500" />
                  <div>
                    <p className="font-medium">Confidentialité garantie</p>
                    <p>Votre CNI est analysée localement. Aucune image n'est transmise à nos serveurs.</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="attestation" className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nom" className="text-gray-300">Nom *</Label>
                    <Input
                      id="nom"
                      value={attestationData.nom}
                      onChange={(e) => setAttestationData({...attestationData, nom: e.target.value})}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <Label htmlFor="prenoms" className="text-gray-300">Prénoms *</Label>
                    <Input
                      id="prenoms"
                      value={attestationData.prenoms}
                      onChange={(e) => setAttestationData({...attestationData, prenoms: e.target.value})}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Vos prénoms"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dateNaissance" className="text-gray-300">Date de naissance *</Label>
                  <Input
                    id="dateNaissance"
                    type="date"
                    value={attestationData.dateNaissance}
                    onChange={(e) => setAttestationData({...attestationData, dateNaissance: e.target.value})}
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="accepte"
                      checked={attestationData.accepte}
                      onCheckedChange={(checked) => 
                        setAttestationData({...attestationData, accepte: checked as boolean})
                      }
                    />
                    <Label htmlFor="accepte" className="text-sm text-gray-300 leading-relaxed">
                      Je certifie sur l'honneur être âgé(e) d'au moins 18 ans et que les informations 
                      fournies sont exactes. Je comprends qu'une fausse déclaration peut entraîner 
                      la suspension de mon compte.
                    </Label>
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="signature"
                      checked={attestationData.signature}
                      onCheckedChange={(checked) => 
                        setAttestationData({...attestationData, signature: checked as boolean})
                      }
                    />
                    <Label htmlFor="signature" className="text-sm text-gray-300">
                      Je signe électroniquement cette déclaration
                    </Label>
                  </div>
                </div>

                <Button
                  onClick={handleAttestationSubmit}
                  className="w-full bg-[#F6B800] text-black hover:bg-[#E5A500]"
                  disabled={!attestationData.accepte || !attestationData.signature}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Valider la déclaration
                </Button>

                <div className="flex items-start gap-2 text-sm text-gray-400 bg-gray-700 p-4 rounded-lg">
                  <AlertTriangle className="w-4 h-4 mt-0.5 text-yellow-500" />
                  <div>
                    <p className="font-medium">Responsabilité légale</p>
                    <p>Toute fausse déclaration est passible de sanctions selon la loi ivoirienne.</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AgeVerification;
