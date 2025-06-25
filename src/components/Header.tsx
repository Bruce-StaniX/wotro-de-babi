
import { Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  discreteMode: boolean;
  onToggleDiscreteMode: () => void;
}

const Header = ({ discreteMode, onToggleDiscreteMode }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <img 
            src="/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png" 
            alt="Wotro de Babi" 
            className="h-16 w-auto object-contain"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-[#F6B800] tracking-wide">
            Wotro de Babi
          </h1>
        </div>
        <Button
          onClick={onToggleDiscreteMode}
          variant={discreteMode ? "default" : "outline"}
          className={`ml-4 flex-shrink-0 ${
            discreteMode 
              ? 'bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90' 
              : 'border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]'
          }`}
        >
          <Users className="w-4 h-4 mr-2" />
          Mode Couple {discreteMode ? 'ON' : 'OFF'}
        </Button>
      </div>
    </header>
  );
};

export default Header;
