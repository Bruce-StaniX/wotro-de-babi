import React from 'react';
import { Gift, Share2, Copy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ReferralData {
  code: string;
  uses: number;
  rewards: number;
  totalEarned: number;
}

interface ReferralSectionProps {
  referralData: ReferralData | null;
}

const ReferralSection = ({ referralData }: ReferralSectionProps) => {
  const { toast } = useToast();

  const shareReferralCode = async () => {
    if (!referralData) return;

    const shareText = `Rejoins-moi sur Wotro de Babi ! Utilise mon code de parrainage ${referralData.code} et obtiens 1h offerte sur ta première réservation !`;
    const shareUrl = `${window.location.origin}?ref=${referralData.code}`;

    // Essayer d'abord l'API Web Share
    if (navigator.share && navigator.canShare) {
      try {
        await navigator.share({
          title: 'Rejoins-moi sur Wotro de Babi',
          text: shareText,
          url: shareUrl
        });
        toast({
          title: "Partagé avec succès !",
          description: "Votre code de parrainage a été partagé",
        });
        return;
      } catch (error) {
        console.log('Web Share API failed, trying clipboard fallback');
      }
    }

    // Fallback: copier dans le presse-papiers
    copyToClipboard(`${shareText}\n${shareUrl}`);
  };

  const copyToClipboard = async (text: string) => {
    try {
      // Méthode moderne avec l'API Clipboard
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast({
          title: "Code copié !",
          description: "Votre code de parrainage a été copié dans le presse-papiers",
        });
        return;
      }

      // Fallback pour les navigateurs plus anciens
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        toast({
          title: "Code copié !",
          description: "Votre code de parrainage a été copié dans le presse-papiers",
        });
      } else {
        throw new Error('Copy command failed');
      }
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      toast({
        title: "Erreur de copie",
        description: "Impossible de copier le code. Voici votre code : " + referralData?.code,
        variant: "destructive"
      });
    }
  };

  if (!referralData) return null;

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-[#F6B800] flex items-center">
          <Gift className="w-5 h-5 mr-2" />
          Programme de parrainage
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-[#F6B800]/10 border border-[#F6B800] rounded-lg p-4">
          <div className="text-center">
            <p className="text-[#FFF8F0] font-semibold mb-2">Votre code de parrainage</p>
            <p className="text-2xl font-bold text-[#F6B800] mb-4">{referralData.code}</p>
            <div className="flex gap-2 justify-center">
              <Button
                onClick={shareReferralCode}
                className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Partager mon code
              </Button>
              <Button
                onClick={() => copyToClipboard(referralData.code)}
                variant="outline"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800]/10"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copier
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-700/50 p-4 rounded-lg">
            <p className="text-2xl font-bold text-[#F6B800]">{referralData.uses}</p>
            <p className="text-sm text-gray-400">Utilisations</p>
          </div>
          <div className="bg-gray-700/50 p-4 rounded-lg">
            <p className="text-2xl font-bold text-[#F6B800]">{referralData.rewards}</p>
            <p className="text-sm text-gray-400">Heures à offrir</p>
          </div>
          <div className="bg-gray-700/50 p-4 rounded-lg">
            <p className="text-2xl font-bold text-[#F6B800]">{referralData.totalEarned}</p>
            <p className="text-sm text-gray-400">Heures gagnées</p>
          </div>
        </div>

        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
          <p className="text-blue-400 font-medium mb-1">Comment ça marche ?</p>
          <ul className="text-sm text-blue-300 space-y-1">
            <li>• Partagez votre code avec vos amis</li>
            <li>• Ils obtiennent 1h offerte à l'inscription</li>
            <li>• Vous gagnez 1h pour chaque parrainage réussi</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReferralSection;
export type { ReferralData };
