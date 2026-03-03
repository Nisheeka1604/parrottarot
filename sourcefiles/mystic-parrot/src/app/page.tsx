'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import ParrotAnimation from '@/components/ParrotAnimation';
import SpreadSelector from '@/components/SpreadSelector';
import CardDeck from '@/components/CardDeck';
import ReadingDisplay from '@/components/ReadingDisplay';
import { TarotCard } from '@/data/tarotCards';

interface SelectedCard {
  card: TarotCard;
  orientation: 'upright' | 'reversed';
}

type AppState = 'intro' | 'select-spread' | 'select-cards' | 'reading';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('intro');
  const [spreadCount, setSpreadCount] = useState<1 | 3 | 5>(3);
  const [selectedCards, setSelectedCards] = useState<SelectedCard[]>([]);

  const handleIntroComplete = () => {
    setAppState('select-spread');
  };

  const handleSpreadSelect = (count: 1 | 3 | 5) => {
    setSpreadCount(count);
    setAppState('select-cards');
  };

  const handleCardsSelected = (cards: SelectedCard[]) => {
    setSelectedCards(cards);
    setAppState('reading');
  };

  const handleRestart = () => {
    setSelectedCards([]);
    setAppState('select-spread');
  };

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-50 via-white to-white opacity-60"/>
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-amber-50/30 to-transparent"/>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <AnimatePresence mode="wait">
          {appState === 'intro' && (
            <ParrotAnimation key="intro" onComplete={handleIntroComplete} />
          )}

          {appState === 'select-spread' && (
            <SpreadSelector key="spread" onSelect={handleSpreadSelect} />
          )}

          {appState === 'select-cards' && (
            <CardDeck 
              key="deck" 
              spreadCount={spreadCount} 
              onComplete={handleCardsSelected} 
            />
          )}

          {appState === 'reading' && (
            <ReadingDisplay 
              key="reading" 
              selectedCards={selectedCards} 
              onRestart={handleRestart} 
            />
          )}
        </AnimatePresence>
      </div>

      {/* Skip intro button */}
      {appState === 'intro' && (
        <button
          onClick={handleIntroComplete}
          className="fixed bottom-8 right-8 z-50 px-4 py-2 text-amber-500/50 hover:text-amber-600 text-sm transition-colors"
        >
          Skip intro →
        </button>
      )}

      {/* Footer credit */}
      {appState !== 'intro' && (
        <footer className="fixed bottom-4 left-0 right-0 text-center z-10">
          <p className="text-amber-400/40 text-xs">
            Mystic Parrot • An Interactive Tarot Experience
          </p>
        </footer>
      )}
    </main>
  );
}
