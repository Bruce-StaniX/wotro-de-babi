
import { useState, useEffect } from 'react';
import { MapPin, ArrowRight, Shield, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface OnboardingFlowProps {
  onComplete: (commune: string, isAnonymous: boolean, language: string) => void;
}

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(20);
  const [location, setLocation] = useState<string>('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('fr');

  const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'nouchi', label: 'Nouchi', flag: '🇨🇮' },
    { code: 'en', label: 'English (bientôt)', flag: '🇬🇧', disabled: true }
  ];

  // Liste des villes triée par ordre alphabétique, sans Anyama
  const communes = [
    'Abidjan', 'Bouaké', 'Daloa', 'Divo', 'Gagnoa', 
    'Korhogo', 'Man', 'San-Pédro', 'Yamoussoukro'
  ];

  const texts = {
    fr: {
      welcome: 'Bienvenue sur Hotro de Babi',
      detecting: 'Détection de votre position',
      inProgress: 'Localisation en cours...',
      description: 'Nous détectons votre ville pour de meilleures recommandations.',
      activate: 'Activer la géolocalisation',
      yourCommune: 'Votre ville',
      selectCommune: 'Sélectionner une ville',
      anonymousConnection: 'Connexion anonyme',
      anonymousDesc: 'Navigation discrète sans compte requis',
      language: 'Langue',
      start: 'Commencer'
    },
    nouchi: {
      welcome: 'Bienvenu sur Hotro de Babi',
      detecting: 'On ka chercher où tu es',
      inProgress: 'On ka chercher...',
      description: 'On ka chercher ta ville pour te montrer les bons trucs.',
      activate: 'Allumer géolocalisation',
      yourCommune: 'Ta ville',
      selectCommune: 'Choisis ta ville',
      anonymousConnection: 'Connexion cachée',
      anonymousDesc: 'Tu peux rester caché sans compte',
      language: 'Langue',
      start: 'On commence'
    }
  };

  const currentTexts = texts[selectedLanguage as keyof typeof texts] || texts.fr;

  // Simulation de la détection GPS
  const detectLocation = async () => {
    setIsDetectingLocation(true);
    setProgress(40);
    
    try {
      // Simuler une détection GPS avec animation
      await new Promise(resolve => setTimeout(resolve, 2000));
      const randomCommune = communes[Math.floor(Math.random() * communes.length)];
      setLocation(randomCommune);
      setProgress(60);
      setStep(2);
    } catch (error) {
      console.error('Erreur de géolocalisation:', error);
      setStep(2);
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleComplete = () => {
    setProgress(100);
    setTimeout(() => {
      onComplete(location || 'Abidjan', isAnonymous, selectedLanguage);
    }, 500);
  };

  useEffect(() => {
    // Auto-démarrer la détection après sélection de langue
    if (step === 1) {
      const timer = setTimeout(() => {
        detectLocation();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 bg-[#121212] bg-opacity-98 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-[#1A1A1A] border-gray-700 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="mb-4">
            <img 
              src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
              alt="Hotro de Babi" 
              className="h-12 w-auto mx-auto mb-3"
              loading="eager"
            />
          </div>
          <CardTitle className="text-[#F6B800] text-xl font-bold">
            {currentTexts.welcome}
          </CardTitle>
          <Progress value={progress} className="mt-4 h-2" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="text-center space-y-4">
              <div className="mb-4">
                <Globe className="w-6 h-6 mx-auto text-[#F6B800] mb-3" />
                <label className="text-sm font-medium text-[#FFF8F0] mb-2 block">
                  {currentTexts.language}
                </label>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2A2A2A] border-gray-600">
                    {languages.map(lang => (
                      <SelectItem 
                        key={lang.code} 
                        value={lang.code}
                        disabled={lang.disabled}
                        className="text-[#FFF8F0] focus:bg-gray-700"
                      >
                        {lang.flag} {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <MapPin className="w-12 h-12 mx-auto text-[#F6B800] animate-pulse" />
              <h3 className="text-[#FFF8F0] font-semibold">
                {currentTexts.detecting}
              </h3>
              <p className="text-gray-400 text-sm">
                {isDetectingLocation 
                  ? currentTexts.inProgress
                  : currentTexts.description
                }
              </p>
              {!isDetectingLocation && !location && (
                <Button 
                  onClick={detectLocation}
                  className="bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-colors"
                >
                  {currentTexts.activate}
                </Button>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-[#FFF8F0] font-semibold mb-4">
                  {currentTexts.yourCommune}
                </h3>
              </div>
              
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="bg-[#2A2A2A] border-gray-600 text-[#FFF8F0]">
                  <SelectValue placeholder={currentTexts.selectCommune} />
                </SelectTrigger>
                <SelectContent className="bg-[#2A2A2A] border-gray-600">
                  {communes.map(commune => (
                    <SelectItem 
                      key={commune} 
                      value={commune}
                      className="text-[#FFF8F0] focus:bg-gray-700"
                    >
                      {commune}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center gap-3 p-4 bg-[#2A2A2A] rounded-lg border border-gray-600">
                <Shield className="w-5 h-5 text-[#F6B800]" />
                <div className="flex-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4 accent-[#F6B800]"
                    />
                    <span className="text-sm text-[#FFF8F0] font-medium">
                      {currentTexts.anonymousConnection}
                    </span>
                  </label>
                  <p className="text-xs text-gray-400 mt-1">
                    {currentTexts.anonymousDesc}
                  </p>
                </div>
              </div>

              <Button
                onClick={handleComplete}
                disabled={!location}
                className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#E5A500] transition-all duration-200 font-medium"
              >
                {currentTexts.start}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingFlow;
