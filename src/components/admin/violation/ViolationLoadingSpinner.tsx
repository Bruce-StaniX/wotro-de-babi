
import React from 'react';

const ViolationLoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F6B800] mx-auto mb-4"></div>
        <p className="text-gray-400">Chargement des violations...</p>
      </div>
    </div>
  );
};

export default ViolationLoadingSpinner;
