
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Download, Upload } from 'lucide-react';
import { Hotel } from '@/types/hotel';

interface EstablishmentQuickActionsProps {
  establishments: Hotel[];
  onReset: () => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const EstablishmentQuickActions = ({ 
  establishments, 
  onReset, 
  onExport, 
  onImport 
}: EstablishmentQuickActionsProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800]">Actions rapides</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-4">
          <Button
            onClick={onReset}
            variant="outline"
            className="border-yellow-600 text-yellow-400 hover:bg-yellow-600 hover:text-black"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Réinitialiser aux données par défaut
          </Button>
          
          <Button
            onClick={onExport}
            variant="outline"
            className="border-green-600 text-green-400 hover:bg-green-600 hover:text-black"
          >
            <Download className="w-4 h-4 mr-2" />
            Exporter les données
          </Button>
          
          <div className="relative">
            <input
              type="file"
              accept=".json"
              onChange={onImport}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Button
              variant="outline"
              className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-black"
            >
              <Upload className="w-4 h-4 mr-2" />
              Importer des données
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EstablishmentQuickActions;
