
import React from 'react';
import StarDisplay from './StarDisplay';

interface UserRatingDisplayProps {
  userRating: {
    rating: number;
    comment?: string;
  };
}

const UserRatingDisplay = ({ userRating }: UserRatingDisplayProps) => {
  return (
    <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700">
      <p className="text-sm text-gray-300 mb-1">Votre note :</p>
      <div className="flex items-center space-x-2">
        <StarDisplay rating={userRating.rating} />
        <span className="text-sm text-[#F6B800]">{userRating.rating}/5</span>
      </div>
      {userRating.comment && (
        <p className="text-sm text-gray-400 mt-2">"{userRating.comment}"</p>
      )}
    </div>
  );
};

export default UserRatingDisplay;
