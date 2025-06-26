
import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export const useLoginForm = () => {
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

  // Debug log to help identify the issue
  console.log('Form state:', { email, password, isLoading, authLoading, isSignUp, isResetPassword });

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
    setIsLoading(false); // Explicitly reset loading state
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleSignUp = useCallback(() => {
    setIsSignUp(prev => !prev);
    setError('');
    setSuccess('');
    setIsLoading(false); // Reset loading state when switching modes
  }, []);

  const handleResetPassword = useCallback(() => {
    setIsResetPassword(true);
    setError('');
    setSuccess('');
    setIsLoading(false); // Reset loading state
  }, []);

  return {
    // State
    email,
    password,
    showPassword,
    isLoading,
    error,
    success,
    isSignUp,
    isResetPassword,
    user,
    authLoading,
    
    // Setters
    setEmail,
    setPassword,
    
    // Handlers
    handleSubmit,
    resetForm,
    togglePasswordVisibility,
    toggleSignUp,
    handleResetPassword,
  };
};
