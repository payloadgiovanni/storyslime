
import React, { useState, useEffect } from 'react';
import { BOOK_SUGGESTIONS } from '../constants.ts';

interface BookSuggestionsModalProps {
  onClose: () => void;
}

const BookSuggestionsModal: React.FC<BookSuggestionsModalProps> = ({ onClose }) => {
  const [suggestion, setSuggestion] = useState('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * BOOK_SUGGESTIONS.length);
    setSuggestion(BOOK_SUGGESTIONS[randomIndex]);
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white rounded-2xl p-8 max-w-md w-full text-center border-4 border-deep-purple relative text-deep-purple"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title" className="font-bungee-shade text-4xl text-tangerine-orange mb-4">Read This!</h2>
        <p className="text-2xl font-bold mb-6">
          {suggestion}
        </p>
        <button
          onClick={onClose}
          className="bg-bubble-gum-pink text-white font-bold text-xl py-2 px-8 rounded-full border-2 border-deep-purple transition-colors duration-200 hover:brightness-95"
          aria-label="Close modal"
        >
          Got it!
        </button>
      </div>
    </div>
  );
};

export default BookSuggestionsModal;
