
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Shield, Lock } from 'lucide-react';
import NumericKeyboard from '@/components/admin/NumericKeyboard';
import { adminCodeService } from '@/services/adminCodeService';

const AdminLogin = () => {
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

    // Simulation d'une vérification
    setTimeout(() => {
      const currentAdminCode = adminCodeService.getCurrentCode();
      
      if (code === currentAdminCode) {
        // Stocker l'autorisation d'accès admin
        sessionStorage.setItem('admin_access', 'granted');
        sessionStorage.setItem('admin_access_time', Date.now().toString());
        
        toast({
          title: "Accès autorisé",
          description: "Redirection vers l'administration...",
        });
        
        navigate('/admin/establishments', { replace: true });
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

  const hasCustomCode = adminCodeService.hasCustomCode();

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-[#F6B800] rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#121212]" />
          </div>
          <CardTitle className="text-[#F6B800] text-2xl">
            Accès Administrateur
          </CardTitle>
          <CardDescription className="text-gray-400">
            Saisissez votre code d'accès à 6 chiffres pour accéder à l'administration des établissements
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center space-y-4">
              <Lock className="w-8 h-8 text-[#F6B800]" />
              
              <NumericKeyboard
                value={code}
                onChange={setCode}
                maxLength={6}
                disabled={isLoading}
              />
              
              {!hasCustomCode && (
                <p className="text-sm text-gray-400 text-center">
                  Code de démonstration : 123456
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading || code.length !== 6}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {isLoading ? 'Vérification...' : 'Accéder à l\'administration'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/admin-code-recovery')}
              className="text-gray-400 hover:text-[#F6B800] text-sm"
            >
              Code oublié ?
            </Button>
          </div>

          <div className="mt-2 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-[#F6B800]"
            >
              ← Retour à l'accueil
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
