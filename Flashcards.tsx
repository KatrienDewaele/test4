import React, { useState } from 'react';
import { Flashcard } from '../types';
import { RefreshCw, ArrowLeft, ArrowRight } from 'lucide-react';

interface FlashcardsProps {
  cards: Flashcard[];
}

const Flashcards: React.FC<FlashcardsProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 200);
  };

  const card = cards[currentIndex];

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div 
        className="relative w-full max-w-md h-64 cursor-pointer perspective-1000 group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front */}
          <div className="absolute w-full h-full bg-white border-2 border-primary rounded-xl shadow-lg flex flex-col items-center justify-center p-8 backface-hidden">
            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-4">Begrip</span>
            <h3 className="text-2xl font-bold text-center text-slate-800">{card.front}</h3>
            <div className="absolute bottom-4 text-slate-400 text-xs flex items-center gap-1">
               <RefreshCw size={12} /> Klik om te draaien
            </div>
          </div>

          {/* Back */}
          <div className="absolute w-full h-full bg-primary text-white rounded-xl shadow-lg flex flex-col items-center justify-center p-8 backface-hidden rotate-y-180">
            <span className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-4">Betekenis</span>
            <p className="text-lg text-center leading-relaxed">{card.back}</p>
          </div>

        </div>
      </div>

      <div className="flex items-center gap-6 mt-8">
        <button 
          onClick={handlePrev}
          className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm transition-all"
        >
          <ArrowLeft size={20} />
        </button>
        <span className="text-sm font-medium text-slate-500">
          {currentIndex + 1} / {cards.length}
        </span>
        <button 
          onClick={handleNext}
          className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm transition-all"
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
