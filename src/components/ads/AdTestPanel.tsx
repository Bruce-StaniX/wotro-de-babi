import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdSlot from './AdSlot';
import AdRevenueStats from './AdRevenueStats';

const AdTestPanel = () => {
  const showInterstitial = () => {
    // Utiliser la fonction globale exposée par AdSlot
    if ((window as any).showInterstitialAd) {
      (window as any).showInterstitialAd();
    } else {
      console.log('Interstitiel non disponible - mode test web');
      // Simuler un interstitiel en mode web avec image
      const modal = document.createElement('div');
      modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
      modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-md mx-4 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=200&fit=crop&auto=format" 
               alt="Publicité" class="w-full h-48 object-cover"/>
          <div class="p-6 text-center">
            <h3 class="text-xl font-bold mb-2 text-black">Publicité Interstitielle</h3>
            <p class="text-gray-600 mb-4">Découvrez nos dernières offres technologiques</p>
            <button onclick="this.closest('.fixed').remove()" 
                    class="bg-[#F6B800] text-black px-6 py-2 rounded hover:bg-[#F6B800]/90">
              Fermer
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      
      // Auto-fermeture après 5 secondes
      setTimeout(() => {
        if (modal.parentElement) {
          modal.remove();
        }
      }, 5000);
    }
  };

  const showRewardedAd = () => {
    if ((window as any).showRewardedAd) {
      (window as any).showRewardedAd();
    } else {
      console.log('Publicité récompensée non disponible - mode test web');
      alert('🎁 Récompense gagnée ! +10 points bonus');
    }
  };

  return (
    <div className="space-y-6">
      {/* Statistiques de revenus */}
      <AdRevenueStats />

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#FFF8F0] text-lg flex items-center gap-2">
            🧪 Panel de Test Publicitaire AdMob
            <Badge className="bg-[#F6B800] text-black">Test</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                className="w-full bg-[#F6B800] text-black hover:bg-[#F6B800]/90 mb-2"
              >
                Afficher Interstitiel
              </Button>
              <AdSlot slot="interstitial" />
            </div>

            <div>
              <h4 className="text-white font-medium mb-2">Publicité Récompensée</h4>
              <AdSlot 
                slot="rewarded"
                autoShow={false}
                onRewardEarned={(reward) => {
                  console.log('Récompense gagnée:', reward);
                  alert(`🎁 Récompense gagnée ! ${reward.amount} ${reward.type}`);
                }}
              />
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-4">
            <h4 className="text-white font-medium mb-2">Publicité Native Exemple</h4>
            <div className="bg-gray-700 rounded-lg p-4 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&h=300&fit=crop&auto=format"
                alt="Publicité native"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="relative z-10">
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdTestPanel;
