
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Building2, Mail, Lock } from 'lucide-react';

const HotelierLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir tous les champs",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulation d'authentification - à remplacer par votre API
    setTimeout(() => {
      // Stocker les informations d'authentification hôtelier
      sessionStorage.setItem('hotelier_auth', JSON.stringify({
        email,
        loginTime: Date.now(),
        hotelierID: `hotelier_${email.split('@')[0]}`
      }));
      
      toast({
        title: "Connexion réussie",
        description: "Redirection vers votre espace hôtelier...",
      });
      
      navigate('/hotelier-dashboard', { replace: true });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-[#F6B800] rounded-full flex items-center justify-center">
            <Building2 className="w-8 h-8 text-[#121212]" />
          </div>
          <CardTitle className="text-[#F6B800] text-2xl">
            Espace Hôtelier
          </CardTitle>
          <CardDescription className="text-gray-400">
            Connectez-vous à votre espace personnel
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">
                Email professionnel
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 pl-10"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">
                Mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 pl-10"
                  disabled={isLoading}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black font-semibold"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <Button
              variant="link"
              className="text-gray-400 hover:text-[#F6B800] text-sm"
            >
              Mot de passe oublié ?
            </Button>
            
            <div className="text-sm text-gray-400">
              Pas encore de compte ?{' '}
              <Button
                variant="link"
                className="text-[#F6B800] hover:text-[#F6B800]/80 p-0 h-auto"
              >
                Contactez-nous
              </Button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-[#F6B800] text-sm"
            >
              ← Retour à l'accueil
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HotelierLogin;
