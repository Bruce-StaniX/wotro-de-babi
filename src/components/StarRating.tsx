
import React from 'react';
import { useStarRating } from '@/hooks/useStarRating';
import StarDisplay from './rating/StarDisplay';
import RatingForm from './rating/RatingForm';
import UserRatingDisplay from './rating/UserRatingDisplay';
import LoadingStars from './rating/LoadingStars';

interface StarRatingProps {
  hotelId: string;
  hotelName: string;
  showForm?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const StarRating = ({ hotelId, hotelName, showForm = false, size = 'md' }: StarRatingProps) => {
  const {
    selectedRating,
    hoveredRating,
    comment,
    showCommentForm,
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
    handleCancelRating,
    setHoveredRating,
    setComment
  } = useStarRating(hotelId, hotelName);

  console.log('StarRating component rendered for hotel:', hotelId, 'showForm:', showForm);
  console.log('Ratings data:', averageRating, 'Total ratings:', totalRatings);
  console.log('User rating:', userRating);
  console.log('Ratings loading:', ratingsLoading);
  console.log('User rating loading:', userRatingLoading);

  // Gérer l'état de chargement
  const isActuallyLoading = ratingsLoading || userRatingLoading;
  
  if (isActuallyLoading) {
    return <LoadingStars size={size} />;
  }

  // En cas d'erreur, afficher l'interface avec des valeurs par défaut
  if (ratingsError || userRatingError) {
    console.error('Error loading ratings, showing fallback:', ratingsError || userRatingError);
  }

  return (
    <div className="space-y-3">
      {/* Affichage de la note moyenne */}
      <div className="flex items-center space-x-2">
        <StarDisplay rating={averageRating} size={size} />
        <span className="text-sm text-gray-300">
          {averageRating > 0 ? averageRating.toFixed(1) : '0.0'} ({totalRatings} avis)
        </span>
      </div>

      {/* Interface de notation pour l'utilisateur */}
      {showForm && showCommentForm && (
        <RatingForm
          selectedRating={selectedRating}
          hoveredRating={hoveredRating}
          comment={comment}
          userRating={userRating}
          isPending={ratingMutation.isPending}
          onStarClick={handleStarClick}
          onStarHover={setHoveredRating}
          onStarLeave={() => setHoveredRating(0)}
          onCommentChange={setComment}
          onSubmit={handleSubmitRating}
          onCancel={handleCancelRating}
        />
      )}

      {/* Affichage de la note existante de l'utilisateur */}
      {userRating && !showCommentForm && showForm && (
        <UserRatingDisplay userRating={userRating} />
      )}
    </div>
  );
};

export default StarRating;
