
import React, { useState } from 'react';
import { Page } from '../types.ts';
import BookSuggestionsModal from './BookSuggestionsModal.tsx';

interface LandingPageProps {
  navigateTo: (page: Page) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ navigateTo }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="text-center flex flex-col items-center justify-center h-full">
      <h1 className="font-bungee-shade text-6xl md:text-8xl text-neon-lime mb-8 drop-shadow-outline-purple">
        StorySlime
      </h1>
      <h2 className="font-baloo text-3xl md:text-5xl font-bold text-white mb-12">
        Pick a Character. Chat. Get Goo’d Up.
      </h2>

      <div className="space-y-6 w-full max-w-sm">
        <button
          onClick={() => navigateTo('chat')}
          className="w-full bg-white text-bubble-gum-pink font-bold text-2xl py-4 px-6 rounded-full border-4 border-deep-purple transition-colors duration-200 hover:bg-gray-200"
          aria-label="Chat with a character"
        >
          💬 Chat With a Character
        </button>
        <button
          onClick={() => navigateTo('goo-meter')}
          className="w-full bg-neon-lime text-deep-purple font-bold text-2xl py-4 px-6 rounded-full border-4 border-deep-purple transition-transform duration-200 hover:brightness-95"
          aria-label="View my brain goo meter"
        >
          🏆 My Brain Goo Meter
        </button>
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-tangerine-orange text-white font-bold text-2xl py-4 px-6 rounded-full border-4 border-deep-purple transition-transform duration-200 hover:brightness-95"
          aria-label="Get a book suggestion"
        >
          📚 What Should I Read Next?
        </button>
      </div>
      <p className="mt-16 font-bold text-white text-2xl">Reading With Attitude.</p>
      
      {isModalOpen && <BookSuggestionsModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default LandingPage;
