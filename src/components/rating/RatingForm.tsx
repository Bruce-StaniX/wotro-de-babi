
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import StarDisplay from './StarDisplay';

interface RatingFormProps {
  selectedRating: number;
  hoveredRating: number;
  comment: string;
  userRating: any;
  isPending: boolean;
  onStarClick: (rating: number) => void;
  onStarHover: (rating: number) => void;
  onStarLeave: () => void;
  onCommentChange: (comment: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

const RatingForm = ({
  selectedRating,
  hoveredRating,
  comment,
  userRating,
  isPending,
  onStarClick,
  onStarHover,
  onStarLeave,
  onCommentChange,
  onSubmit,
  onCancel
}: RatingFormProps) => {
  return (
    <div className="space-y-3 p-4 bg-gray-800 rounded-lg border border-gray-700">
      <div>
        <p className="text-sm text-gray-300 mb-2">
          {userRating ? 'Modifier votre note :' : 'Noter cet établissement :'}
        </p>
        <StarDisplay
          rating={selectedRating || userRating?.rating || 0}
          interactive={true}
          hoveredRating={hoveredRating}
          selectedRating={selectedRating}
          onStarClick={onStarClick}
          onStarHover={onStarHover}
          onStarLeave={onStarLeave}
        />
        {selectedRating > 0 && (
          <p className="text-xs text-[#F6B800] mt-1">
            {selectedRating} étoile{selectedRating > 1 ? 's' : ''} sélectionnée{selectedRating > 1 ? 's' : ''}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <Textarea
          placeholder="Partagez votre expérience (optionnel)..."
          value={comment}
          onChange={(e) => onCommentChange(e.target.value)}
          className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
          rows={3}
        />
        <div className="flex space-x-2">
          <Button
            onClick={onSubmit}
            disabled={isPending || selectedRating === 0}
            className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
          >
            {isPending ? 'Enregistrement...' : 'Enregistrer la note'}
          </Button>
          <Button
            variant="outline"
            onClick={onCancel}
            className="border-gray-600 text-gray-300"
          >
            Annuler
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RatingForm;
