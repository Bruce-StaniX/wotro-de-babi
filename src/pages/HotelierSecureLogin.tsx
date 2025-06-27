import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Building2, Lock } from 'lucide-react';
import NumericKeyboard from '@/components/admin/NumericKeyboard';
import { hotelierCodeService } from '@/services/hotelierCodeService';

const HotelierSecureLogin = () => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code.length !== 6) {
      toast({
        title: "Code incomplet",
        description: "Veuillez saisir un code à 6 chiffres",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulation d'une vérification avec le service de code
    setTimeout(() => {
      if (hotelierCodeService.isValidCode(code)) {
        // Stocker l'autorisation d'accès hôtelier
        sessionStorage.setItem('hotelier_access', 'granted');
        sessionStorage.setItem('hotelier_access_time', Date.now().toString());
        
        toast({
          title: "Accès autorisé",
          description: "Redirection vers votre espace hôtelier...",
        });
        
        navigate('/hotelier', { replace: true });
      } else {
        toast({
          title: "Code incorrect",
          description: "Le code saisi n'est pas valide",
          variant: "destructive",
        });
        setCode('');
      }
      setIsLoading(false);
    }, 1000);
  };

  const currentCode = hotelierCodeService.getCurrentCode();
  const hasCustomCode = hotelierCodeService.hasCustomCode();

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-xs bg-gray-800 border-gray-700">
        <CardHeader className="text-center pb-3">
          <div className="mx-auto mb-2 w-12 h-12 bg-[#F6B800] rounded-full flex items-center justify-center">
            <Building2 className="w-6 h-6 text-[#121212]" />
          </div>
          <CardTitle className="text-[#F6B800] text-lg">
            Espace Hôtelier
          </CardTitle>
          <CardDescription className="text-gray-400 text-xs">
            Code d'accès à 6 chiffres
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-3">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col items-center space-y-3">
              <Lock className="w-6 h-6 text-[#F6B800]" />
              
              <NumericKeyboard
                value={code}
                onChange={setCode}
                maxLength={6}
                disabled={isLoading}
              />
              
              <p className="text-xs text-gray-400 text-center">
                {hasCustomCode ? (
                  <>Code personnalisé requis</>
                ) : (
                  <>Code démo : {currentCode}</>
                )}
              </p>
            </div>

            <Button
              type="submit"
              disabled={isLoading || code.length !== 6}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black text-sm h-8"
            >
              {isLoading ? 'Vérification...' : 'Accéder'}
            </Button>
          </form>

          <div className="mt-3 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/hotelier-code-recovery')}
              className="text-gray-400 hover:text-[#F6B800] text-xs h-auto p-1"
            >
              Code oublié ?
            </Button>
          </div>

          <div className="mt-1 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-[#F6B800] text-xs h-auto p-1"
            >
              ← Retour
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HotelierSecureLogin;
