
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackButton from '@/components/BackButton';
import GamificationSystem from '@/components/GamificationSystem';

const Gamification = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <BackButton />
          <div>
            <h1 className="text-3xl font-bold">Mes récompenses</h1>
            <p className="text-gray-400">Collectionnez des badges et gagnez des heures gratuites</p>
          </div>
        </div>

        <GamificationSystem />
      </div>

      <Footer />
    </div>
  );
};

export default Gamification;
