
import React from 'react';

const AboutHero = () => {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center mb-6">
        <img 
          src="/lovable-uploads/f7451733-011d-49ee-9e16-6f2290900ae1.png" 
          alt="Wotro de Babi" 
          className="h-16 w-auto object-contain mr-4"
        />
        <h1 className="text-4xl font-bold text-[#F6B800]">Wotro de Babi</h1>
      </div>
      <p className="text-xl text-gray-300 max-w-2xl mx-auto">
        La première plateforme de réservation discrète en Côte d'Ivoire, 
        dédiée au bien-être et à l'intimité des couples.
      </p>
    </div>
  );
};

export default AboutHero;
