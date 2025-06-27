
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Backspace } from 'lucide-react';

interface NumericKeyboardProps {
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  disabled?: boolean;
}

const NumericKeyboard = ({ value, onChange, maxLength, disabled }: NumericKeyboardProps) => {
  const [shuffledNumbers, setShuffledNumbers] = useState<number[]>([]);

  // Fonction pour mélanger les chiffres
  const shuffleNumbers = useCallback(() => {
    const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    setShuffledNumbers(numbers);
  }, []);

  useEffect(() => {
    shuffleNumbers();
  }, [shuffleNumbers]);

  const handleNumberClick = (number: number) => {
    if (disabled || value.length >= maxLength) return;
    onChange(value + number.toString());
  };

  const handleBackspace = () => {
    if (disabled) return;
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    if (disabled) return;
    onChange('');
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Affichage du code saisi */}
      <div className="flex space-x-2 mb-4">
        {Array.from({ length: maxLength }).map((_, index) => (
          <div
            key={index}
            className="w-12 h-12 border-2 border-gray-600 bg-gray-700 rounded-md flex items-center justify-center text-white text-xl font-bold"
          >
            {value[index] ? '●' : ''}
          </div>
        ))}
      </div>

      {/* Clavier numérique */}
      <div className="grid grid-cols-3 gap-3 max-w-xs">
        {shuffledNumbers.slice(1).map((number) => (
          <Button
            key={number}
            variant="outline"
            size="lg"
            onClick={() => handleNumberClick(number)}
            disabled={disabled}
            className="w-16 h-16 text-xl font-bold bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
          >
            {number}
          </Button>
        ))}
        
        {/* Ligne du bas avec 0 au milieu */}
        <Button
          variant="outline"
          size="lg"
          onClick={handleClear}
          disabled={disabled}
          className="w-16 h-16 text-sm font-bold bg-red-700 border-red-600 text-white hover:bg-red-600"
        >
          C
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleNumberClick(shuffledNumbers[0])}
          disabled={disabled}
          className="w-16 h-16 text-xl font-bold bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
        >
          {shuffledNumbers[0]}
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={handleBackspace}
          disabled={disabled}
          className="w-16 h-16 bg-yellow-700 border-yellow-600 text-white hover:bg-yellow-600"
        >
          <Backspace className="w-6 h-6" />
        </Button>
      </div>

      <Button
        variant="outline"
        onClick={shuffleNumbers}
        disabled={disabled}
        className="mt-4 text-sm text-gray-400 hover:text-[#F6B800] border-gray-600"
      >
        Mélanger les chiffres
      </Button>
    </div>
  );
};

export default NumericKeyboard;
