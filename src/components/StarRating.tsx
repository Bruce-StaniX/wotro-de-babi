
import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RatingService, CreateRatingData } from '@/services/ratingService';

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

  console.log('StarRating component rendered for hotel:', hotelId, 'showForm:', showForm);

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  // Récupérer les notes de l'hôtel avec timeout et retry limité
  const { data: ratings = [], isLoading: ratingsLoading, error: ratingsError } = useQuery({
    queryKey: ['hotel-ratings', hotelId],
    queryFn: () => RatingService.getHotelRatings(hotelId),
    retry: 1,
    staleTime: 30000,
    gcTime: 300000, // 5 minutes
    refetchOnWindowFocus: false,
    // Timeout automatique après 10 secondes
    meta: {
      timeout: 10000
    }
  });

  // Récupérer la note de l'utilisateur actuel avec gestion d'erreur améliorée
  const { data: userRating, isLoading: userRatingLoading, error: userRatingError } = useQuery({
    queryKey: ['user-rating', hotelId],
    queryFn: () => RatingService.getUserRating(hotelId),
    retry: 1,
    staleTime: 30000,
    gcTime: 300000, // 5 minutes
    refetchOnWindowFocus: false,
    // Timeout automatique après 8 secondes
    meta: {
      timeout: 8000
    }
  });

  console.log('Ratings data:', ratings);
  console.log('User rating:', userRating);
  console.log('Ratings loading:', ratingsLoading);
  console.log('User rating loading:', userRatingLoading);
  console.log('Ratings error:', ratingsError);
  console.log('User rating error:', userRatingError);

  // Mutation pour créer/mettre à jour une note
  const ratingMutation = useMutation({
    mutationFn: (ratingData: CreateRatingData) => RatingService.createOrUpdateRating(ratingData),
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
      console.error('Erreur lors de l\'enregistrement de la note:', error);
      toast({
        title: "Erreur",
        description: error.message || "Impossible d'enregistrer votre note. Assurez-vous d'être connecté.",
        variant: "destructive"
      });
    }
  });

  // Calculer la note moyenne
  const averageRating = ratings.length > 0 
    ? RatingService.calculateAverageRating(ratings)
    : 0;
  const totalRatings = ratings.length;

  console.log('Average rating:', averageRating, 'Total ratings:', totalRatings);

  const handleStarClick = (rating: number) => {
    if (!showForm) return;
    
    console.log('Star clicked:', rating);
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

    console.log('Submitting rating:', selectedRating, 'Comment:', comment);
    ratingMutation.mutate({
      hotel_id: hotelId,
      rating: selectedRating,
      comment: comment.trim() || undefined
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

  // Gérer l'état de chargement avec timeout
  const isActuallyLoading = ratingsLoading || userRatingLoading;
  
  // Affichage pendant le chargement limité à 10 secondes max
  if (isActuallyLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`${sizeClasses[size]} text-gray-400 animate-pulse`} />
            ))}
          </div>
          <span className="text-sm text-gray-300">Chargement des notes...</span>
        </div>
      </div>
    );
  }

  // En cas d'erreur, afficher l'interface avec des valeurs par défaut
  if (ratingsError || userRatingError) {
    console.error('Error loading ratings, showing fallback:', ratingsError || userRatingError);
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
