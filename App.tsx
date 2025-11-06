
import React, { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage.tsx';
import ChatPage from './components/ChatPage.tsx';
import GooMeterPage from './components/GooMeterPage.tsx';
import { Page } from './types.ts';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const navigateTo = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'chat':
        return <ChatPage navigateTo={navigateTo} />;
      case 'goo-meter':
        return <GooMeterPage navigateTo={navigateTo} />;
      case 'landing':
      default:
        return <LandingPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="font-baloo min-h-screen w-full bg-bubble-gum-pink text-white flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
