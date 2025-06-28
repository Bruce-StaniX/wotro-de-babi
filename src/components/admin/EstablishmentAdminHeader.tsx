
import React from 'react';

interface EstablishmentAdminHeaderProps {
  title: string;
  description: string;
}

const EstablishmentAdminHeader = ({ title, description }: EstablishmentAdminHeaderProps) => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-[#F6B800] mb-2">
        {title}
      </h1>
      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
};

export default EstablishmentAdminHeader;
