
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GamificationSystem from '@/components/GamificationSystem';

const Gamification = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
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
