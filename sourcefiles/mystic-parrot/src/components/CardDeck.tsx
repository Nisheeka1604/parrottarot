'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { TarotCard as TarotCardType, tarotCards, getCardOrientation } from '@/data/tarotCards';
import TarotCard from './TarotCard';

interface SelectedCard {
  card: TarotCardType;
  orientation: 'upright' | 'reversed';
}

interface CardDeckProps {
  spreadCount: 1 | 3 | 5;
  onComplete: (selectedCards: SelectedCard[]) => void;
}

export default function CardDeck({ spreadCount, onComplete }: CardDeckProps) {
  const [shuffledDeck, setShuffledDeck] = useState<TarotCardType[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    // Shuffle the deck on mount
    const shuffled = [...tarotCards].sort(() => Math.random() - 0.5);
    setShuffledDeck(shuffled);
  }, []);

  const handleCardSelect = (index: number) => {
    if (isRevealing) return;
    if (selectedIndices.includes(index)) {
      setSelectedIndices(selectedIndices.filter(i => i !== index));
    } else if (selectedIndices.length < spreadCount) {
      setSelectedIndices([...selectedIndices, index]);
    }
  };

  const handleReveal = () => {
    if (selectedIndices.length !== spreadCount) return;
    setIsRevealing(true);
    
    // Create selected cards with orientations
    const selected: SelectedCard[] = selectedIndices.map(index => ({
      card: shuffledDeck[index],
      orientation: getCardOrientation()
    }));

    // Wait for flip animation then proceed
    setTimeout(() => {
      onComplete(selected);
    }, 2000);
  };

  const spreadLabels = {
    1: 'Select 1 card for Quick Insight',
    3: 'Select 3 cards for Past–Present–Future',
    5: 'Select 5 cards for Deep Reading'
  };

  const positionLabels = ['Past', 'Present', 'Future', 'Above', 'Below'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 mb-2"
        >
          Focus Your Intention
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-amber-700/70 text-sm"
        >
          {spreadLabels[spreadCount]}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-amber-600 font-medium"
        >
          {selectedIndices.length} / {spreadCount} selected
        </motion.div>
      </div>

      {/* Selected cards preview */}
      <AnimatePresence>
        {selectedIndices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <div className="flex justify-center items-end gap-4 flex-wrap">
              {selectedIndices.map((cardIndex, i) => (
                <motion.div
                  key={cardIndex}
                  initial={{ scale: 0, y: 50 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: 50 }}
                  className="flex flex-col items-center"
                >
                  <TarotCard
                    card={shuffledDeck[cardIndex]}
                    orientation="upright"
                    isFlipped={isRevealing}
                    isSelected={true}
                    size="medium"
                    delay={isRevealing ? i * 0.3 : 0}
                  />
                  {spreadCount > 1 && (
                    <span className="mt-2 text-xs text-amber-600 font-medium">
                      {spreadCount === 3 ? positionLabels[i] : `Card ${i + 1}`}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reveal button */}
      <AnimatePresence>
        {selectedIndices.length === spreadCount && !isRevealing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReveal}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-indigo-900 font-bold rounded-full shadow-lg hover:shadow-amber-400/50 transition-shadow"
            >
              ✨ Reveal Your Reading ✨
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card deck grid */}
      {!isRevealing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative"
        >
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11 gap-2 justify-items-center">
            {shuffledDeck.slice(0, 22).map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, rotateY: 180 }}
                animate={{ 
                  opacity: selectedIndices.includes(index) ? 0.3 : 1, 
                  rotateY: 0,
                  scale: selectedIndices.includes(index) ? 0.9 : 1
                }}
                transition={{ delay: index * 0.03 }}
                whileHover={!selectedIndices.includes(index) ? { y: -8, scale: 1.05 } : {}}
                onClick={() => handleCardSelect(index)}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedIndices.includes(index) ? 'pointer-events-none' : ''
                }`}
              >
                <div className="w-14 h-20 sm:w-16 sm:h-24 rounded-lg bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 border border-amber-400/70 shadow-md hover:shadow-amber-400/30 hover:border-amber-400 flex items-center justify-center transition-all duration-200">
                  <svg viewBox="0 0 40 50" className="w-8 h-10 text-amber-400/50">
                    <path 
                      d="M20 5 L23 15 L33 17 L25 24 L27 34 L20 29 L13 34 L15 24 L7 17 L17 15 Z" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Loading state during reveal */}
      {isRevealing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <svg className="w-12 h-12 text-amber-500" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="30 60"/>
            </svg>
          </motion.div>
          <p className="mt-4 text-amber-600 font-serif">The cards are revealing their wisdom...</p>
        </motion.div>
      )}
    </motion.div>
  );
}
