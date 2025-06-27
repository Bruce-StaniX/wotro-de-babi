
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import { useKeycloakAuth } from '@/hooks/useKeycloakAuth';
import { useNavigate } from 'react-router-dom';

export const KeycloakAuthButton = () => {
  const { user, signOut, isLoading } = useKeycloakAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  if (isLoading) {
    return (
      <Button variant="outline" disabled>
        Chargement...
      </Button>
    );
  }

  if (!user) {
    return (
      <Button
        variant="outline"
        onClick={() => navigate('/login')}
        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
      >
        <User className="w-4 h-4 mr-2" />
        Connexion
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-400 hidden sm:inline">
        {user.email}
      </span>
      <Button
        variant="outline"
        onClick={handleSignOut}
        className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
      >
        <LogOut className="w-4 h-4 mr-2" />
        <span className="hidden sm:inline">Déconnexion</span>
      </Button>
    </div>
  );
};
