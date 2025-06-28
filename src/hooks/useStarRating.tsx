
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { RatingService, CreateRatingData } from '@/services/ratingService';

export const useStarRating = (hotelId: string, hotelName: string) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [showCommentForm, setShowCommentForm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Récupérer les notes de l'hôtel
  const { data: ratings = [], isLoading: ratingsLoading, error: ratingsError } = useQuery({
    queryKey: ['hotel-ratings', hotelId],
    queryFn: () => RatingService.getHotelRatings(hotelId),
    retry: 2,
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });

  // Récupérer la note de l'utilisateur actuel
  const { data: userRating, isLoading: userRatingLoading, error: userRatingError } = useQuery({
    queryKey: ['user-rating', hotelId],
    queryFn: () => RatingService.getUserRating(hotelId),
    retry: 2,
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });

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

  const handleStarClick = (rating: number) => {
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

  const handleCancelRating = () => {
    setShowCommentForm(false);
    setSelectedRating(userRating?.rating || 0);
    setComment('');
  };

  const averageRating = ratings.length > 0 
    ? RatingService.calculateAverageRating(ratings)
    : 0;
  const totalRatings = ratings.length;

  return {
    selectedRating,
    setSelectedRating,
    hoveredRating,
    setHoveredRating,
    comment,
    setComment,
    showCommentForm,
    setShowCommentForm,
    ratings,
    userRating,
    ratingsLoading,
    userRatingLoading,
    ratingsError,
    userRatingError,
    ratingMutation,
    averageRating,
    totalRatings,
    handleStarClick,
    handleSubmitRating,
    handleCancelRating
  };
};
