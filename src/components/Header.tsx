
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
        <h1 className="text-2xl font-bold text-[#F6B800]">Wotro de Babi</h1>
        <Button
          onClick={onToggleDiscreteMode}
          variant={discreteMode ? "default" : "outline"}
          className={`${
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
