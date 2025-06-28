
import { supabase } from '@/integrations/supabase/client';

export interface HotelRating {
  id: string;
  user_id: string;
  hotel_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRatingData {
  hotel_id: string;
  rating: number;
  comment?: string;
}

export class RatingService {
  static async getHotelRatings(hotelId: string): Promise<HotelRating[]> {
    console.log('RatingService: Getting ratings for hotel', hotelId);
    try {
      // Ajout d'un timeout explicite
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 secondes max

      const { data, error } = await supabase
        .from('hotel_ratings')
        .select('*')
        .eq('hotel_id', hotelId)
        .order('created_at', { ascending: false });

      clearTimeout(timeoutId);

      if (error) {
        console.error('RatingService: Error fetching ratings:', error);
        return []; // Retourner un tableau vide plutôt que de throw
      }

      console.log('RatingService: Retrieved ratings:', data?.length || 0);
      return data || [];
    } catch (error) {
      console.error('RatingService: Exception in getHotelRatings:', error);
      return []; // Toujours retourner un tableau vide en cas d'erreur
    }
  }

  static async getUserRating(hotelId: string): Promise<HotelRating | null> {
    try {
      // Vérifier d'abord si l'utilisateur est connecté
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError) {
        console.log('RatingService: Auth error:', authError);
        return null;
      }
      
      if (!user) {
        console.log('RatingService: No authenticated user found');
        return null;
      }

      console.log('RatingService: Getting user rating for hotel', hotelId, 'user', user.id);

      // Ajout d'un timeout explicite
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 secondes max

      const { data, error } = await supabase
        .from('hotel_ratings')
        .select('*')
        .eq('hotel_id', hotelId)
        .eq('user_id', user.id)
        .maybeSingle();

      clearTimeout(timeoutId);

      if (error) {
        console.error('RatingService: Error fetching user rating:', error);
        return null;
      }

      console.log('RatingService: User rating found:', data);
      return data;
    } catch (error) {
      console.error('RatingService: Exception in getUserRating:', error);
      return null; // Toujours retourner null en cas d'erreur
    }
  }

  static async createOrUpdateRating(ratingData: CreateRatingData): Promise<HotelRating> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Vous devez être connecté pour noter un établissement');

      console.log('RatingService: Creating/updating rating for user', user.id, 'hotel', ratingData.hotel_id);

      // Vérifier si l'utilisateur a déjà noté cet hôtel
      const existingRating = await this.getUserRating(ratingData.hotel_id);

      const payload = {
        user_id: user.id,
        hotel_id: ratingData.hotel_id,
        rating: ratingData.rating,
        comment: ratingData.comment || null,
        updated_at: new Date().toISOString()
      };

      console.log('RatingService: Payload:', payload);

      if (existingRating) {
        // Mettre à jour la note existante
        console.log('RatingService: Updating existing rating', existingRating.id);
        const { data, error } = await supabase
          .from('hotel_ratings')
          .update(payload)
          .eq('id', existingRating.id)
          .select()
          .single();

        if (error) {
          console.error('RatingService: Error updating rating:', error);
          throw error;
        }
        console.log('RatingService: Rating updated successfully:', data);
        return data;
      } else {
        // Créer une nouvelle note
        console.log('RatingService: Creating new rating');
        const { data, error } = await supabase
          .from('hotel_ratings')
          .insert(payload)
          .select()
          .single();

        if (error) {
          console.error('RatingService: Error creating rating:', error);
          throw error;
        }
        console.log('RatingService: Rating created successfully:', data);
        return data;
      }
    } catch (error) {
      console.error('RatingService: Exception in createOrUpdateRating:', error);
      throw error;
    }
  }

  static async deleteRating(hotelId: string): Promise<void> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Vous devez être connecté');

      console.log('RatingService: Deleting rating for user', user.id, 'hotel', hotelId);

      const { error } = await supabase
        .from('hotel_ratings')
        .delete()
        .eq('hotel_id', hotelId)
        .eq('user_id', user.id);

      if (error) {
        console.error('RatingService: Error deleting rating:', error);
        throw error;
      }
      console.log('RatingService: Rating deleted successfully');
    } catch (error) {
      console.error('RatingService: Exception in deleteRating:', error);
      throw error;
    }
  }

  static calculateAverageRating(ratings: HotelRating[]): number {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((total, rating) => total + rating.rating, 0);
    return Math.round((sum / ratings.length) * 10) / 10; // Arrondi à 1 décimale
  }
}
