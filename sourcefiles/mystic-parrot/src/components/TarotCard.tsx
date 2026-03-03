'use client';

import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { TarotCard as TarotCardType } from '@/data/tarotCards';

interface TarotCardProps {
  card: TarotCardType;
  orientation: 'upright' | 'reversed';
  isFlipped: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
  delay?: number;
  size?: 'small' | 'medium' | 'large';
}

export default function TarotCard({ 
  card, 
  orientation, 
  isFlipped, 
  isSelected = false,
  onSelect,
  delay = 0,
  size = 'medium'
}: TarotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    small: 'w-20 h-32',
    medium: 'w-32 h-48',
    large: 'w-40 h-60'
  };

  const cardSymbols: Record<string, React.ReactNode> = {
    "The Fool": <path d="M25 10 Q30 5 35 10 L37 25 L33 30 L27 30 L23 25 Z M30 32 L30 50 M25 38 L35 38 M25 50 L30 65 L35 50" stroke="currentColor" strokeWidth="2" fill="none"/>,
    "The Magician": <><circle cx="30" cy="15" r="5" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 22 L30 50 M20 30 L40 30 M25 55 L30 50 L35 55" stroke="currentColor" strokeWidth="2" fill="none"/><text x="30" y="68" textAnchor="middle" fontSize="8" fill="currentColor">∞</text></>,
    "The High Priestess": <><path d="M30 8 L30 25 M20 15 L40 15" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="22" cy="35" r="8" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="38" cy="35" r="8" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 45 L30 65" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Empress": <><path d="M30 10 L20 30 L30 25 L40 30 Z" stroke="currentColor" strokeWidth="2" fill="none"/><ellipse cx="30" cy="45" rx="12" ry="18" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Emperor": <><path d="M20 15 L30 8 L40 15 L40 25 L30 20 L20 25 Z" stroke="currentColor" strokeWidth="2" fill="none"/><rect x="22" y="30" width="16" height="25" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M22 45 L38 45" stroke="currentColor" strokeWidth="2"/></>,
    "The Hierophant": <><path d="M30 8 L30 20 M25 14 L35 14" stroke="currentColor" strokeWidth="3" fill="none"/><path d="M20 25 L30 35 L40 25 L40 50 L30 60 L20 50 Z" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Lovers": <><path d="M22 20 A8 8 0 1 1 30 28 A8 8 0 1 1 38 20" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 28 L30 55 M22 40 L38 40" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Chariot": <><rect x="18" y="25" width="24" height="30" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="20" cy="58" r="5" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="40" cy="58" r="5" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 10 L25 25 L35 25 Z" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "Strength": <><ellipse cx="30" cy="25" rx="15" ry="10" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 35 Q15 50 20 60 Q30 65 40 60 Q45 50 40 35" stroke="currentColor" strokeWidth="2" fill="none"/><text x="30" y="48" textAnchor="middle" fontSize="10" fill="currentColor">∞</text></>,
    "The Hermit": <><circle cx="30" cy="15" r="8" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 23 L30 55 M25 30 L35 30 M20 55 L40 55" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="30" cy="15" r="3" fill="currentColor"/></>,
    "Wheel of Fortune": <><circle cx="30" cy="35" r="22" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="30" cy="35" r="12" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 13 L30 57 M8 35 L52 35" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "Justice": <><path d="M30 10 L30 55" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M15 25 L45 25" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M15 25 L10 35 L20 35 Z M45 25 L40 35 L50 35 Z" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Hanged Man": <><path d="M20 10 L40 10" stroke="currentColor" strokeWidth="3" fill="none"/><path d="M30 10 L30 25" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="30" cy="55" r="8" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 33 L30 47 M25 38 L35 38" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "Death": <><circle cx="30" cy="20" r="12" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M24 16 L24 24 M36 16 L36 24 M26 28 L34 28" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M25 35 L35 35 L38 55 L22 55 Z" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "Temperance": <><path d="M20 20 L20 45 Q30 55 40 45 L40 20 Q30 10 20 20 Z" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 32 Q30 42 40 32" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Devil": <><path d="M30 8 L25 20 L35 20 Z" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 20 L30 35 L40 20" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 35 L30 55" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M22 60 L30 55 L38 60" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Tower": <><rect x="22" y="20" width="16" height="40" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M22 20 L30 8 L38 20" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M15 25 L20 15 M45 25 L40 15 M12 35 L18 25 M48 35 L42 25" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Star": <><path d="M30 8 L33 20 L45 22 L36 30 L38 42 L30 36 L22 42 L24 30 L15 22 L27 20 Z" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 50 Q30 55 40 50" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Moon": <><path d="M35 15 A12 12 0 1 0 35 45 A8 8 0 1 1 35 15" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 55 L25 50 L30 55 L35 50 L40 55" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The Sun": <><circle cx="30" cy="30" r="12" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 10 L30 5 M30 55 L30 50 M10 30 L5 30 M55 30 L50 30 M16 16 L12 12 M44 44 L48 48 M44 16 L48 12 M16 44 L12 48" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "Judgement": <><path d="M30 8 L25 25 L35 25 Z" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 25 L30 40" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M20 45 L30 40 L40 45 L40 60 L20 60 Z" stroke="currentColor" strokeWidth="2" fill="none"/></>,
    "The World": <><ellipse cx="30" cy="35" rx="18" ry="25" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="30" cy="35" r="10" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M30 25 L30 45 M22 35 L38 35" stroke="currentColor" strokeWidth="1" fill="none"/></>
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: isHovered && !isFlipped ? -10 : 0,
        scale: isSelected ? 1.05 : 1
      }}
      transition={{ delay, duration: 0.3 }}
      whileHover={!isFlipped ? { y: -10 } : {}}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onSelect}
      className={`${sizeClasses[size]} perspective-1000 cursor-pointer relative`}
      style={{ perspective: '1000px' }}
    >
      {/* Glow effect on hover */}
      {isHovered && !isFlipped && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 blur-xl -z-10"
        />
      )}
      
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card Back */}
        <div 
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 border-2 border-amber-400 shadow-xl flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="w-[85%] h-[90%] border border-amber-300/30 rounded-lg flex items-center justify-center p-2">
            <svg viewBox="0 0 60 70" className="w-full h-full text-amber-400/60">
              <path 
                d="M30 5 L35 20 L50 22 L39 32 L42 47 L30 40 L18 47 L21 32 L10 22 L25 20 Z" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1"
              />
              <circle cx="30" cy="55" r="8" fill="none" stroke="currentColor" strokeWidth="1"/>
              <path d="M26 55 L34 55 M30 51 L30 59" stroke="currentColor" strokeWidth="1"/>
            </svg>
          </div>
        </div>

        {/* Card Front */}
        <div 
          className={`absolute inset-0 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-amber-500 shadow-xl flex flex-col items-center justify-between p-3 ${orientation === 'reversed' ? 'rotate-180' : ''}`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Card Name */}
          <div className="text-center">
            <h3 className={`font-serif text-indigo-900 font-bold ${size === 'large' ? 'text-sm' : 'text-xs'}`}>
              {card.name}
            </h3>
            <span className={`text-amber-600 ${size === 'large' ? 'text-xs' : 'text-[10px]'}`}>
              {orientation === 'reversed' ? '(Reversed)' : '(Upright)'}
            </span>
          </div>

          {/* Card Symbol */}
          <div className="flex-1 flex items-center justify-center">
            <svg viewBox="0 0 60 70" className={`${size === 'large' ? 'w-20 h-24' : 'w-16 h-20'} text-indigo-800`}>
              {cardSymbols[card.name] || (
                <circle cx="30" cy="35" r="20" fill="none" stroke="currentColor" strokeWidth="2"/>
              )}
            </svg>
          </div>

          {/* Keywords */}
          <div className="text-center">
            <p className={`text-indigo-600/70 italic ${size === 'large' ? 'text-xs' : 'text-[9px]'}`}>
              {card.keywords.slice(0, 2).join(' • ')}
            </p>
          </div>

          {/* Gold corner accents */}
          <div className="absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-amber-400 rounded-tl"/>
          <div className="absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-amber-400 rounded-tr"/>
          <div className="absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-amber-400 rounded-bl"/>
          <div className="absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-amber-400 rounded-br"/>
        </div>
      </motion.div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shadow-lg z-10"
        >
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
