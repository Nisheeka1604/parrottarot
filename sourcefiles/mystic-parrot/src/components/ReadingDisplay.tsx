'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { TarotCard as TarotCardType } from '@/data/tarotCards';
import TarotCard from './TarotCard';

interface SelectedCard {
  card: TarotCardType;
  orientation: 'upright' | 'reversed';
}

interface ReadingDisplayProps {
  selectedCards: SelectedCard[];
  onRestart: () => void;
}

export default function ReadingDisplay({ selectedCards, onRestart }: ReadingDisplayProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showCombined, setShowCombined] = useState(false);
  const [combinedReading, setCombinedReading] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [revealedCards, setRevealedCards] = useState<boolean[]>(new Array(selectedCards.length).fill(false));

  const positionLabels: Record<number, string[]> = {
    1: ['Your Insight'],
    3: ['The Past', 'The Present', 'The Future'],
    5: ['The Past', 'The Present', 'The Future', 'What Guides You', 'What Challenges You']
  };

  useEffect(() => {
    // Reveal cards one by one
    const revealCard = (index: number) => {
      if (index < selectedCards.length) {
        setTimeout(() => {
          setRevealedCards(prev => {
            const newRevealed = [...prev];
            newRevealed[index] = true;
            return newRevealed;
          });
          setCurrentCardIndex(index);
          revealCard(index + 1);
        }, 1500);
      } else {
        // All cards revealed, fetch AI reading
        setTimeout(() => {
          setShowCombined(true);
          fetchCombinedReading();
        }, 1000);
      }
    };

    revealCard(0);
  }, [selectedCards]);

  const fetchCombinedReading = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cards: selectedCards.map((sc, i) => ({
            name: sc.card.name,
            orientation: sc.orientation,
            position: positionLabels[selectedCards.length][i]
          }))
        })
      });

      if (!response.ok) throw new Error('Failed to get reading');
      
      const data = await response.json();
      setCombinedReading(data.reading);
    } catch (error) {
      // Fallback reading if API fails
      setCombinedReading(generateFallbackReading(selectedCards));
    } finally {
      setIsLoading(false);
    }
  };

  const generateFallbackReading = (cards: SelectedCard[]): string => {
    const cardSummaries = cards.map((sc, i) => {
      const meaning = sc.orientation === 'upright' ? sc.card.uprightMeaning : sc.card.reversedMeaning;
      return `${positionLabels[cards.length][i]}: ${sc.card.name} (${sc.orientation}) - ${meaning}`;
    }).join('\n\n');

    return `🔮 Your Reading\n\n${cardSummaries}\n\n✨ Overall Insight\n\nThe cards have spoken, weaving together a tapestry of wisdom for your journey. ${
      cards.length === 1 
        ? 'This single card offers a focused message for you to contemplate.'
        : cards.length === 3
        ? 'Together, these three cards reveal the flow of your path through past, present, and future.'
        : 'These five cards create a comprehensive picture of the energies surrounding you.'
    } Trust your intuition as you interpret these messages, for the truest meanings often arise from within.`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-5xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 mb-2">
          Your Reading Revealed
        </h2>
        <div className="h-0.5 w-40 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent"/>
      </motion.div>

      {/* Cards Display */}
      <div className={`flex justify-center items-start gap-6 flex-wrap mb-12 ${selectedCards.length === 1 ? '' : 'md:flex-nowrap'}`}>
        {selectedCards.map((selectedCard, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ 
              opacity: revealedCards[index] ? 1 : 0.3, 
              y: revealedCards[index] ? 0 : 30 
            }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center max-w-[200px]"
          >
            {/* Position Label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: revealedCards[index] ? 1 : 0 }}
              className="text-amber-600 font-serif text-sm mb-3 tracking-wide"
            >
              {positionLabels[selectedCards.length][index]}
            </motion.p>

            {/* Card */}
            <TarotCard
              card={selectedCard.card}
              orientation={selectedCard.orientation}
              isFlipped={revealedCards[index]}
              size="large"
            />

            {/* Individual Meaning */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ 
                opacity: revealedCards[index] ? 1 : 0,
                height: revealedCards[index] ? 'auto' : 0
              }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center"
            >
              <p className="text-xs text-indigo-800 leading-relaxed">
                {selectedCard.orientation === 'upright' 
                  ? selectedCard.card.uprightMeaning.slice(0, 150) + '...'
                  : selectedCard.card.reversedMeaning.slice(0, 150) + '...'
                }
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Combined Reading */}
      {showCombined && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 md:p-8 border border-amber-200 shadow-lg"
        >
          <h3 className="text-xl md:text-2xl font-serif text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 mb-6">
            ✨ Combined Wisdom ✨
          </h3>

          {isLoading ? (
            <div className="flex flex-col items-center py-8">
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1, repeat: Infinity }
                }}
                className="mb-4"
              >
                <svg className="w-16 h-16" viewBox="0 0 60 60" fill="none">
                  <circle cx="30" cy="30" r="25" stroke="url(#loadingGradient)" strokeWidth="3" strokeLinecap="round" strokeDasharray="80 40"/>
                  <defs>
                    <linearGradient id="loadingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B"/>
                      <stop offset="100%" stopColor="#7C3AED"/>
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
              <p className="text-amber-700 font-serif italic animate-pulse">
                The mystic parrot channels the wisdom of the cards...
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="prose prose-amber max-w-none"
            >
              {combinedReading.split('\n').map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-indigo-900 leading-relaxed mb-4 last:mb-0"
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Action Buttons */}
      {showCombined && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-4 mt-8 flex-wrap"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full shadow-lg hover:shadow-amber-400/50 transition-shadow"
          >
            🔄 New Reading
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white text-amber-700 font-medium rounded-full border-2 border-amber-300 shadow-lg hover:bg-amber-50 transition-colors"
          >
            🏠 Start Over
          </motion.button>
        </motion.div>
      )}

      {/* Decorative footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center mt-12"
      >
        <p className="text-amber-500/50 text-xs">
          🦜 May the wisdom of the cards illuminate your path
        </p>
      </motion.div>
    </motion.div>
  );
}
