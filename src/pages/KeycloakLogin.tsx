
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';

const KeycloakLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { signIn, signUp, user, isLoading: authLoading, resetPassword } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  // Vérifier si l'utilisateur vient d'une confirmation d'email
  useEffect(() => {
    const confirmed = searchParams.get('confirmed');
    if (confirmed === 'true') {
      toast({
        title: "Email confirmé !",
        description: "Votre compte a été confirmé avec succès. Vous pouvez maintenant vous connecter. Si la connexion échoue, attendez quelques minutes et réessayez.",
        duration: 8000,
      });
    }
  }, [searchParams, toast]);

  // Rediriger si déjà connecté
  useEffect(() => {
    if (user && !authLoading) {
      navigate('/', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isResetPassword) {
      if (!email.trim()) {
        setError('Veuillez entrer votre email');
        return;
      }
      
      setIsLoading(true);
      try {
        const result = await resetPassword(email);
        if (result.error) {
          setError(result.error);
          toast({
            title: "Erreur",
            description: result.error,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Email envoyé",
            description: "Un lien de réinitialisation a été envoyé à votre email",
          });
          setIsResetPassword(false);
        }
      } catch (err) {
        setError('Erreur lors de l\'envoi de l\'email');
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs requis');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      let result;
      if (isSignUp) {
        result = await signUp(email, password);
        if (!result.error) {
          toast({
            title: "Inscription réussie",
            description: "Vérifiez votre email pour confirmer votre compte",
          });
          // Rester sur la page pour permettre la connexion après confirmation
          setIsSignUp(false);
          setPassword('');
        }
      } else {
        result = await signIn(email, password);
        if (!result.error) {
          toast({
            title: "Connexion réussie",
            description: "Redirection en cours...",
          });
          navigate('/', { replace: true });
        }
      }

      if (result.error) {
        setError(result.error);
        toast({
          title: "Erreur",
          description: result.error,
          variant: "destructive",
          duration: 8000,
        });
      }
    } catch (err) {
      const errorMessage = 'Une erreur inattendue s\'est produite';
      setError(errorMessage);
      toast({
        title: "Erreur",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setIsSignUp(false);
    setIsResetPassword(false);
    setError('');
    setEmail('');
    setPassword('');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
        <div className="text-[#F6B800] text-lg">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="text-center mb-4">
            <img 
              src="/lovable-uploads/1d659ec2-3886-4a98-8d99-983834bd7efd.png" 
              alt="Wotro de Babi" 
              className="h-12 w-auto mx-auto mb-2"
              loading="eager"
            />
            <h1 className="text-2xl font-bold text-[#F6B800]">Wotro de Babi</h1>
          </div>
          <CardTitle className="text-center text-[#FFF8F0]">
            {isResetPassword ? 'Mot de passe oublié' : (isSignUp ? 'Inscription' : 'Connexion')}
          </CardTitle>
          <CardDescription className="text-center text-gray-400">
            {isResetPassword 
              ? 'Entrez votre email pour recevoir un lien de réinitialisation'
              : (isSignUp ? 'Créez votre compte' : 'Connectez-vous à votre compte')
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-gray-300">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="votre@email.com"
                required
                disabled={isLoading}
              />
            </div>
            
            {!isResetPassword && (
              <div>
                <Label htmlFor="password" className="text-gray-300">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-gray-700 border-gray-600 text-white pr-10"
                    placeholder="Votre mot de passe"
                    required
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>
            )}

            {error && (
              <div className="text-red-400 text-sm text-center bg-red-900/20 p-3 rounded border border-red-800">
                {error}
              </div>
            )}
            
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#F6B800] hover:bg-[#F6B800]/90 text-black"
            >
              {isLoading ? 'Chargement...' : (
                isResetPassword ? 'Envoyer le lien' : (isSignUp ? "S'inscrire" : 'Se connecter')
              )}
            </Button>
          </form>

          <div className="mt-4 space-y-3">
            {isResetPassword ? (
              <div className="text-center">
                <Button
                  variant="link"
                  onClick={resetForm}
                  className="text-[#F6B800] hover:text-[#F6B800]/80"
                  disabled={isLoading}
                >
                  ← Retour à la connexion
                </Button>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <Button
                    variant="link"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-[#F6B800] hover:text-[#F6B800]/80"
                    disabled={isLoading}
                  >
                    {isSignUp ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? S\'inscrire'}
                  </Button>
                </div>

                {!isSignUp && (
                  <div className="text-center">
                    <Button
                      variant="link"
                      onClick={() => setIsResetPassword(true)}
                      className="text-gray-400 hover:text-[#F6B800] text-sm"
                      disabled={isLoading}
                    >
                      Mot de passe oublié ?
                    </Button>
                  </div>
                )}
              </>
            )}

            <div className="text-center">
              <Link to="/" className="text-gray-400 hover:text-[#F6B800] text-sm">
                ← Retour à l'accueil
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KeycloakLogin;
