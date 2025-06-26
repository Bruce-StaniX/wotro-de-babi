
import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSimpleAuth } from '@/hooks/useSimpleAuth';
import { useToast } from '@/hooks/use-toast';

export const useLoginForm = () => {
  const [email, setEmail] = useState('test@exemple.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  
  const { signIn, user, isLoading: authLoading } = useSimpleAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  console.log('useLoginForm state:', { 
    email: !!email, 
    isLoading, 
    authLoading, 
    user: !!user,
    userEmail: user?.email 
  });

  // Redirection immédiate si l'utilisateur est connecté
  useEffect(() => {
    if (user && !authLoading) {
      console.log('User authenticated, redirecting immediately:', user.email);
      navigate('/', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, isSignUp, isResetPassword });
    
    if (!email.trim()) {
      setError('Veuillez saisir votre email');
      return;
    }
    
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      console.log('Attempting sign in for:', email);
      await signIn(email);
      
      console.log('Sign in successful, waiting for auth state update...');
      setSuccess('Connexion réussie !');
      toast({
        title: "Connexion réussie",
        description: "Redirection en cours...",
      });
      // La redirection sera gérée par le useEffect qui surveille user
      return;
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
  }, [email, signIn, toast]);

  const resetForm = useCallback(() => {
    setIsSignUp(false);
    setIsResetPassword(false);
    setError('');
    setSuccess('');
    setEmail('test@exemple.com');
    setPassword('');
    setIsLoading(false);
  }, []);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleSignUp = useCallback(() => {
    setIsSignUp(prev => !prev);
    setError('');
    setSuccess('');
    setIsLoading(false);
  }, []);

  const handleResetPassword = useCallback(() => {
    setIsResetPassword(true);
    setError('');
    setSuccess('');
    setIsLoading(false);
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
