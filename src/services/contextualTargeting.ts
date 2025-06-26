
import { AdMob } from '@capacitor-community/admob';

export interface ContextualData {
  commune?: string;
  ambiance?: string;
  mode_discret?: boolean;
  price_range?: string;
}

export class ContextualTargeting {
  static async setTargetingData(data: ContextualData): Promise<void> {
    try {
      const keywords: string[] = [];
      
      if (data.commune) {
        keywords.push(`location_${data.commune.toLowerCase()}`);
      }
      
      if (data.ambiance) {
        keywords.push(`ambiance_${data.ambiance.toLowerCase()}`);
      }
      
      if (data.mode_discret) {
        keywords.push('discrete_mode');
      }
      
      if (data.price_range) {
        keywords.push(`price_${data.price_range.toLowerCase()}`);
      }

      // Définir les mots-clés pour le ciblage contextuel
      await AdMob.requestConsentInfo();
      
      // Note: La configuration des mots-clés se fait généralement
      // lors de la préparation de l'annonce, pas globalement
      console.log('Mots-clés de ciblage définis:', keywords);
      
    } catch (error) {
      console.error('Erreur configuration ciblage:', error);
    }
  }

  static getKeywordsFromHotel(hotel: any): string[] {
    const keywords: string[] = [];
    
    if (hotel.commune) {
      keywords.push(`location_${hotel.commune.toLowerCase()}`);
    }
    
    if (hotel.discretion) {
      keywords.push(`discretion_${hotel.discretion}`);
    }
    
    if (hotel.pricePerNight) {
      if (hotel.pricePerNight < 20000) keywords.push('budget');
      else if (hotel.pricePerNight > 35000) keywords.push('luxury');
      else keywords.push('mid_range');
    }
    
    return keywords;
  }
}
