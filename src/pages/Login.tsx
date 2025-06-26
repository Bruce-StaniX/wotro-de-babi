
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/auth/LoginForm';
import { AuthToggle } from '@/components/auth/AuthToggle';
import { useLoginForm } from '@/hooks/useLoginForm';

const Login = () => {
  const {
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
    setEmail,
    setPassword,
    handleSubmit,
    resetForm,
    togglePasswordVisibility,
    toggleSignUp,
    handleResetPassword,
  } = useLoginForm();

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
          <LoginForm
            email={email}
            password={password}
            showPassword={showPassword}
            isLoading={isLoading}
            authLoading={authLoading}
            error={error}
            success={success}
            isSignUp={isSignUp}
            isResetPassword={isResetPassword}
            setEmail={setEmail}
            setPassword={setPassword}
            handleSubmit={handleSubmit}
            togglePasswordVisibility={togglePasswordVisibility}
          />

          <AuthToggle
            isResetPassword={isResetPassword}
            isSignUp={isSignUp}
            isLoading={isLoading}
            resetForm={resetForm}
            toggleSignUp={toggleSignUp}
            handleResetPassword={handleResetPassword}
          />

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
