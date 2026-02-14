import React, { useState, useEffect } from 'react';
import { Quote } from '../types';
import { EASTER_EGG_QUOTES } from '../constants';
import { X, RefreshCcw } from 'lucide-react';

interface EasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

const EasterEgg: React.FC<EasterEggProps> = ({ isOpen, onClose }) => {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);

  useEffect(() => {
    if (isOpen) {
      pickRandomQuote();
    }
  }, [isOpen]);

  const pickRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * EASTER_EGG_QUOTES.length);
    setCurrentQuote(EASTER_EGG_QUOTES[randomIndex]);
  };

  if (!isOpen || !currentQuote) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm relative shadow-2xl transform animate-slide-up border-t-4 border-cyGreen">
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>
        
        <div className="text-center pt-4 pb-6">
          <div className="text-4xl mb-4">✨</div>
          <h3 className="text-xl font-hand font-bold text-cyGreen mb-6">奇遇掉落</h3>
          
          <div className="bg-oatWhite p-6 rounded-lg mb-6 relative">
            <span className="absolute top-2 left-2 text-4xl text-cyGreen/20 font-serif">“</span>
            <p className="text-gray-700 font-serif text-lg leading-relaxed relative z-10 px-2">
              {currentQuote.text}
            </p>
            <span className="absolute bottom-[-10px] right-4 text-4xl text-cyGreen/20 font-serif rotate-180">“</span>
          </div>
          
          <p className="text-right text-gray-500 text-sm font-hand">—— {currentQuote.source}</p>
        </div>

        <button 
          onClick={pickRandomQuote}
          className="w-full py-3 bg-cyGreen/10 text-cyGreen rounded-xl hover:bg-cyGreen/20 transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <RefreshCcw size={16} />
          再抽一张
        </button>
      </div>
    </div>
  );
};

export default EasterEgg;