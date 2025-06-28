
import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface StarRatingProps {
  hotelId: string;
  hotelName: string;
  showForm?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const StarRating = ({ hotelId, hotelName, showForm = false, size = 'md' }: StarRatingProps) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  // Récupérer les notes de l'hôtel
  const { data: ratings, isLoading } = useQuery({
    queryKey: ['hotel-ratings', hotelId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('hotel_ratings')
        .select('*')
        .eq('hotel_id', hotelId);

      if (error) throw error;
      return data || [];
    }
  });

  // Récupérer la note de l'utilisateur actuel
  const { data: userRating } = useQuery({
    queryKey: ['user-rating', hotelId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('hotel_ratings')
        .select('*')
        .eq('hotel_id', hotelId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;
      return data;
    }
  });

  // Mutation pour créer/mettre à jour une note
  const ratingMutation = useMutation({
    mutationFn: async ({ rating, comment }: { rating: number; comment: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Vous devez être connecté pour noter un établissement');

      const ratingData = {
        user_id: user.id,
        hotel_id: hotelId,
        rating,
        comment: comment.trim() || null,
        updated_at: new Date().toISOString()
      };

      if (userRating) {
        // Mettre à jour la note existante
        const { data, error } = await supabase
          .from('hotel_ratings')
          .update(ratingData)
          .eq('id', userRating.id)
          .select()
          .single();

        if (error) throw error;
        return data;
      } else {
        // Créer une nouvelle note
        const { data, error } = await supabase
          .from('hotel_ratings')
          .insert(ratingData)
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hotel-ratings', hotelId] });
      queryClient.invalidateQueries({ queryKey: ['user-rating', hotelId] });
      toast({
        title: "Note enregistrée",
        description: `Votre note pour ${hotelName} a été ${userRating ? 'mise à jour' : 'enregistrée'}.`,
      });
      setShowCommentForm(false);
      setComment('');
      setSelectedRating(0);
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.message || "Impossible d'enregistrer votre note.",
        variant: "destructive"
      });
    }
  });

  // Calculer la note moyenne
  const averageRating = ratings && ratings.length > 0 
    ? ratings.reduce((sum, rating) => sum + rating.rating, 0) / ratings.length 
    : 0;

  const totalRatings = ratings?.length || 0;

  const handleStarClick = (rating: number) => {
    if (!showForm) return;
    
    setSelectedRating(rating);
    setShowCommentForm(true);
  };

  const handleSubmitRating = () => {
    if (selectedRating === 0) {
      toast({
        title: "Note requise",
        description: "Veuillez sélectionner une note avant de continuer.",
        variant: "destructive"
      });
      return;
    }

    ratingMutation.mutate({
      rating: selectedRating,
      comment: comment
    });
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return Array.from({ length: 5 }, (_, index) => {
      const starNumber = index + 1;
      const isFilled = starNumber <= Math.floor(rating);
      const isHalfFilled = starNumber === Math.ceil(rating) && rating % 1 !== 0;

      return (
        <Star
          key={index}
          className={`${sizeClasses[size]} ${
            interactive 
              ? 'cursor-pointer transition-colors hover:text-[#F6B800]' 
              : ''
          } ${
            isFilled || (interactive && starNumber <= (hoveredRating || selectedRating))
              ? 'text-[#F6B800] fill-[#F6B800]'
              : isHalfFilled
              ? 'text-[#F6B800] fill-[#F6B800] opacity-50'
              : 'text-gray-400'
          }`}
          onClick={interactive ? () => handleStarClick(starNumber) : undefined}
          onMouseEnter={interactive ? () => setHoveredRating(starNumber) : undefined}
          onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
        />
      );
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center space-x-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`${sizeClasses[size]} text-gray-400 animate-pulse`} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Affichage de la note moyenne */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          {renderStars(averageRating)}
        </div>
        <span className="text-sm text-gray-300">
          {averageRating > 0 ? averageRating.toFixed(1) : '0.0'} ({totalRatings} avis)
        </span>
      </div>

      {/* Interface de notation pour l'utilisateur */}
      {showForm && (
        <div className="space-y-3 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <div>
            <p className="text-sm text-gray-300 mb-2">
              {userRating ? 'Modifier votre note :' : 'Noter cet établissement :'}
            </p>
            <div className="flex items-center space-x-1">
              {renderStars(selectedRating || userRating?.rating || 0, true)}
            </div>
            {selectedRating > 0 && (
              <p className="text-xs text-[#F6B800] mt-1">
                {selectedRating} étoile{selectedRating > 1 ? 's' : ''} sélectionnée{selectedRating > 1 ? 's' : ''}
              </p>
            )}
          </div>

          {showCommentForm && (
            <div className="space-y-3">
              <Textarea
                placeholder="Partagez votre expérience (optionnel)..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                rows={3}
              />
              <div className="flex space-x-2">
                <Button
                  onClick={handleSubmitRating}
                  disabled={ratingMutation.isPending || selectedRating === 0}
                  className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                >
                  {ratingMutation.isPending ? 'Enregistrement...' : 'Enregistrer la note'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCommentForm(false);
                    setSelectedRating(userRating?.rating || 0);
                    setComment('');
                  }}
                  className="border-gray-600 text-gray-300"
                >
                  Annuler
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Affichage de la note existante de l'utilisateur */}
      {userRating && !showCommentForm && showForm && (
        <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-300 mb-1">Votre note :</p>
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              {renderStars(userRating.rating)}
            </div>
            <span className="text-sm text-[#F6B800]">{userRating.rating}/5</span>
          </div>
          {userRating.comment && (
            <p className="text-sm text-gray-400 mt-2">"{userRating.comment}"</p>
          )}
        </div>
      )}
    </div>
  );
};

export default StarRating;
