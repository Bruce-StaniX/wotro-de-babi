
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdSlot from './AdSlot';

const AdTestPanel = () => {
  const showInterstitial = () => {
    // Utiliser la fonction globale exposée par AdSlot
    if ((window as any).showInterstitialAd) {
      (window as any).showInterstitialAd();
    } else {
      console.log('Interstitiel non disponible - mode test web');
      // Simuler un interstitiel en mode web
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white p-8 rounded-lg max-w-sm mx-4 text-center">
          <h3 class="text-xl font-bold mb-4 text-black">Publicité Interstitielle</h3>
          <p class="text-gray-600 mb-4">Ceci est un exemple de publicité interstitielle</p>
          <button onclick="this.parentElement.parentElement.remove()" class="bg-blue-500 text-white px-4 py-2 rounded">
            Fermer
          </button>
        </div>
      `;
      document.body.appendChild(modal);
      
      // Auto-fermeture après 3 secondes
      setTimeout(() => {
        if (modal.parentElement) {
          modal.remove();
        }
      }, 3000);
    }
  };

  return (
    <Card className="bg-gray-800 border-gray-700 mb-6">
      <CardHeader>
        <CardTitle className="text-[#FFF8F0] text-lg flex items-center gap-2">
          🧪 Panel de Test Publicitaire
          <Badge className="bg-[#F6B800] text-black">Test</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-white font-medium mb-2">Bannière Publicitaire</h4>
            <AdSlot 
              slot="banner" 
              className="mb-2"
              onAdLoaded={() => console.log('Test banner loaded')}
              onAdFailed={(error) => console.log('Test banner failed:', error)}
            />
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-2">Publicité Interstitielle</h4>
            <Button 
              onClick={showInterstitial}
              className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            >
              Afficher Interstitiel
            </Button>
            <AdSlot slot="interstitial" />
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-4">
          <h4 className="text-white font-medium mb-2">Publicité Native Exemple</h4>
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="text-xs text-gray-400 mb-2">Publicité sponsorisée</div>
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#F6B800] to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">🏨</span>
              </div>
              <div className="flex-1">
                <h5 className="text-white font-semibold text-sm mb-1">Hôtel Premium Partenaire</h5>
                <p className="text-gray-300 text-xs mb-2">Réservez maintenant et bénéficiez de 20% de réduction sur votre première nuit</p>
                <Button size="sm" className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90 text-xs">
                  Voir l'offre
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdTestPanel;
