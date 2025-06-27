
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export const AuthButton = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  // Don't render anything if user is not authenticated
  if (!user) {
    return null;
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
