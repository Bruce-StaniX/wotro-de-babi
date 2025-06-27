
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="text-[#F6B800] hover:bg-gray-800"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">À propos de Wotro de Babi</h1>
      </div>
    </header>
  );
};

export default AboutHeader;
