
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PrivacyModeSelector from '@/components/PrivacyModeSelector';
import ConnectionStatus from '@/components/ConnectionStatus';
import NotificationSystem from '@/components/NotificationSystem';
import { useIsMobile } from '@/hooks/use-mobile';
import { Notification } from '@/components/NotificationSystem';

interface IndexLayoutProps {
  children: React.ReactNode;
  notifications: Notification[];
  onRemoveNotification: (id: string) => void;
}

const IndexLayout: React.FC<IndexLayoutProps> = ({
  children,
  notifications,
  onRemoveNotification
}) => {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0] relative">
      <ConnectionStatus />
      
      {/* Système de notifications */}
      <NotificationSystem 
        notifications={notifications}
        onRemove={onRemoveNotification}
      />

      <Header />

      {/* Privacy Mode Selector - Only visible on desktop */}
      {!isMobile && (
        <div className="container mx-auto px-4 py-4">
          <PrivacyModeSelector />
        </div>
      )}

      {children}

      <Footer />
    </div>
  );
};

export default IndexLayout;
