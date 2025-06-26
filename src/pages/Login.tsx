import { useState, useCallback, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const { signIn, signUp, resetPassword, user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect if already logged in
  useEffect(() => {
    if (user && !authLoading) {
      console.log('User already logged in, redirecting to home...', user.email);
      toast({
        title: "Connexion réussie",
        description: `Bienvenue ${user.email}!`,
      });
      navigate('/', { replace: true });
    }
  }, [user, authLoading, navigate, toast]);

  // Don't render the form if user is already logged in
  if (user && !authLoading) {
    return null;
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, isSignUp, isResetPassword });
    
    if (!email.trim()) {
      setError('Veuillez saisir votre email');
      return;
    }

    if (!isResetPassword && !password.trim()) {
      setError('Veuillez saisir votre mot de passe');
      return;
    }
    
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      let result;
      
      if (isResetPassword) {
        console.log('Attempting password reset for:', email);
        result = await resetPassword(email);
        if (!result.error) {
          setSuccess('Un email de réinitialisation a été envoyé à votre adresse email.');
          setIsResetPassword(false);
        }
      } else if (isSignUp) {
        console.log('Attempting sign up for:', email);
        result = await signUp(email, password);
        if (!result.error) {
          setSuccess('Inscription réussie ! Vérifiez votre email pour confirmer votre compte.');
          setIsSignUp(false);
        }
      } else {
        console.log('Attempting sign in for:', email);
        result = await signIn(email, password);
        
        if (!result.error) {
          console.log('Sign in successful, waiting for redirect...');
          setSuccess('Connexion réussie ! Redirection en cours...');
          toast({
            title: "Connexion réussie",
            description: "Redirection vers la page d'accueil...",
          });
          
          // Force redirect after a short delay if automatic redirect doesn't work
          setTimeout(() => {
            console.log('Force redirecting to home page');
            navigate('/', { replace: true });
          }, 1000);
          
          return;
        }
      }

      if (result && result.error) {
        console.log('Authentication error:', result.error);
        setError(result.error);
        toast({
          title: "Erreur de connexion",
          description: result.error,
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error('Unexpected error during authentication:', err);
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
  }, [email, password, isResetPassword, isSignUp, resetPassword, signUp, signIn, navigate, toast]);

  const resetForm = useCallback(() => {
    setIsSignUp(false);
    setIsResetPassword(false);
    setError('');
    setSuccess('');
    setEmail('');
    setPassword('');
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleSignUp = useCallback(() => {
    setIsSignUp(prev => !prev);
    setError('');
    setSuccess('');
  }, []);

  const handleResetPassword = useCallback(() => {
    setIsResetPassword(true);
    setError('');
    setSuccess('');
  }, []);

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
            {isResetPassword 
              ? 'Réinitialiser le mot de passe'
              : isSignUp 
                ? 'Créer un compte' 
                : 'Connexion'
            }
          </CardTitle>
          <CardDescription className="text-center text-gray-400">
            {isResetPassword 
              ? 'Entrez votre email pour recevoir un lien de réinitialisation'
              : isSignUp 
                ? 'Rejoignez notre plateforme'
                : 'Connectez-vous à votre compte'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#FFF8F0]">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                placeholder="votre@email.com"
                autoComplete="email"
                disabled={isLoading}
              />
            </div>
            
            {!isResetPassword && (
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#FFF8F0]">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0] pr-10"
                    placeholder="Votre mot de passe"
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={togglePasswordVisibility}
                    tabIndex={-1}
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
              <Alert className="bg-red-900 border-red-700">
                <AlertDescription className="text-red-200">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-green-900 border-green-700">
                <AlertDescription className="text-green-200">
                  {success}
                </AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-[#F6B800] hover:bg-[#E5A700] text-black"
              disabled={isLoading || authLoading}
            >
              {isLoading 
                ? 'Chargement...' 
                : isResetPassword 
                  ? 'Envoyer le lien'
                  : isSignUp 
                    ? 'S\'inscrire' 
                    : 'Se connecter'
              }
            </Button>
          </form>

          <div className="mt-4 space-y-2">
            {isResetPassword ? (
              <Button
                variant="link"
                onClick={resetForm}
                className="w-full text-[#F6B800] hover:text-[#E5A700] flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                <ArrowLeft className="w-4 h-4" />
                Retour à la connexion
              </Button>
            ) : (
              <>
                <Button
                  variant="link"
                  onClick={toggleSignUp}
                  className="w-full text-[#F6B800] hover:text-[#E5A700]"
                  disabled={isLoading}
                >
                  {isSignUp 
                    ? 'Déjà un compte ? Se connecter'
                    : 'Pas de compte ? S\'inscrire'
                  }
                </Button>
                
                {!isSignUp && (
                  <Button
                    variant="link"
                    onClick={handleResetPassword}
                    className="w-full text-gray-400 hover:text-[#F6B800] text-sm"
                    disabled={isLoading}
                  >
                    Mot de passe oublié ?
                  </Button>
                )}
              </>
            )}
          </div>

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
