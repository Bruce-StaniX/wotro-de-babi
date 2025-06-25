
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export const AuthButton = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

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
        onClick={signOut}
        className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
      >
        <LogOut className="w-4 h-4 mr-2" />
        <span className="hidden sm:inline">Déconnexion</span>
      </Button>
    </div>
  );
};
