
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/auth/LoginForm';
import { AuthToggle } from '@/components/auth/AuthToggle';
import { useSimpleAuth } from '@/hooks/useSimpleAuth';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('test@exemple.com');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, user, isLoading: authLoading } = useSimpleAuth();
  const navigate = useNavigate();

  console.log('Login page render:', { 
    user: !!user, 
    userEmail: user?.email,
    authLoading, 
    isLoading 
  });

  // Affichage du chargement pendant la vérification de l'authentification
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
        <div className="text-[#F6B800] text-lg">Vérification de l'authentification...</div>
      </div>
    );
  }

  // Si l'utilisateur est connecté, afficher un message de redirection
  if (user) {
    console.log('User is authenticated, showing redirect message');
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
        <div className="text-[#F6B800] text-lg">Utilisateur connecté, redirection en cours...</div>
      </div>
    );
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await signIn(email);
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="text-center mb-4">
            <img 
              src="/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png" 
              alt="Wotro de Babi" 
              className="h-12 w-auto mx-auto mb-2"
              loading="eager"
            />
            <h1 className="text-2xl font-bold text-[#F6B800]">Wotro de Babi</h1>
          </div>
          <CardTitle className="text-center text-[#FFF8F0]">
            Connexion
          </CardTitle>
          <CardDescription className="text-center text-gray-400">
            Connectez-vous à votre compte
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-gray-300">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="Entrez votre email"
              />
            </div>
            
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Link to="/" className="text-gray-400 hover:text-[#F6B800] text-sm">
              ← Retour à l'accueil
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
