
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, AlertCircle } from 'lucide-react';

interface ApiKeyInputProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  error: string | null;
}

const ApiKeyInput: React.FC<ApiKeyInputProps> = ({
  apiKey,
  setApiKey,
  onSubmit,
  isLoading,
  error
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-[#F6B800]">
            <MapPin className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Configuration Google Maps</h3>
          </div>
          <p className="text-gray-300 text-sm">
            Pour afficher la carte, veuillez entrer votre clé API Google Maps.
          </p>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Clé API Google Maps"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-gray-700 border-gray-600 text-white"
              disabled={isLoading}
            />
            <Button 
              onClick={onSubmit}
              className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
              disabled={isLoading || !apiKey.trim()}
            >
              {isLoading ? 'Chargement...' : 'Charger'}
            </Button>
          </div>
          <p className="text-xs text-gray-400">
            Obtenez votre clé API sur{' '}
            <a 
              href="https://console.cloud.google.com/apis/credentials" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#F6B800] hover:underline"
            >
              Google Cloud Console
            </a>
          </p>
          {error && (
            <div className="text-red-400 text-sm flex items-center gap-2 p-3 bg-red-900/20 rounded border border-red-800">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {isLoading && (
            <div className="text-[#F6B800] text-sm flex items-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-[#F6B800] border-t-transparent rounded-full"></div>
              <span>Chargement de Google Maps en cours...</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ApiKeyInput;
