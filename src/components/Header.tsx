
import { Button } from '@/components/ui/button';
import { Award, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrivacyModeSelector from './PrivacyModeSelector';
import { AuthButton } from './auth/AuthButton';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-4 flex-1 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img 
            src="/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png" 
            alt="Wotro de Babi" 
            className="h-12 w-auto object-contain"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-[#F6B800] tracking-wide">
            Wotro de Babi
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => navigate('/hotelier')}
            className="text-[#F6B800] hover:bg-gray-800 flex items-center gap-2"
          >
            <Building2 className="w-4 h-4" />
            <span className="hidden sm:inline">Espace Hôtelier</span>
          </Button>
          
          <Button
            variant="ghost"
            onClick={() => navigate('/gamification')}
            className="text-[#F6B800] hover:bg-gray-800 flex items-center gap-2"
          >
            <Award className="w-4 h-4" />
            <span className="hidden sm:inline">Récompenses</span>
          </Button>
          
          <div className="ml-4 flex-shrink-0">
            <PrivacyModeSelector />
          </div>
          
          <AuthButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
