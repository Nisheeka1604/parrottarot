'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface ParrotAnimationProps {
  onComplete: () => void;
}

// Pre-computed sparkle positions to avoid hydration mismatch
// Using deterministic values instead of Math.random()
const SPARKLE_POSITIONS = [
  { left: 25, top: 30, x: -80, y: 120 },
  { left: 70, top: 45, x: 150, y: -60 },
  { left: 35, top: 65, x: -120, y: 80 },
  { left: 55, top: 25, x: 90, y: -140 },
  { left: 80, top: 55, x: -40, y: 160 },
  { left: 20, top: 70, x: 180, y: 30 },
  { left: 65, top: 35, x: -160, y: -90 },
  { left: 45, top: 75, x: 60, y: 110 },
  { left: 30, top: 40, x: -100, y: -50 },
  { left: 75, top: 60, x: 130, y: 70 },
  { left: 50, top: 20, x: -70, y: -120 },
  { left: 85, top: 45, x: 40, y: 140 },
  { left: 40, top: 80, x: -140, y: -30 },
  { left: 60, top: 30, x: 110, y: 90 },
  { left: 22, top: 55, x: -50, y: -80 },
  { left: 78, top: 70, x: 170, y: 50 },
  { left: 48, top: 38, x: -90, y: 130 },
  { left: 68, top: 62, x: 80, y: -100 },
  { left: 32, top: 48, x: -130, y: 60 },
  { left: 58, top: 72, x: 100, y: -70 },
];

export default function ParrotAnimation({ onComplete }: ParrotAnimationProps) {
  const [stage, setStage] = useState<'cage' | 'parrot' | 'deck' | 'pick' | 'complete'>('cage');
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted state to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage('parrot'), 1500),
      setTimeout(() => setStage('deck'), 3000),
      setTimeout(() => setStage('pick'), 4500),
      setTimeout(() => setStage('complete'), 6500),
      setTimeout(() => onComplete(), 7000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white overflow-hidden">
      {/* Golden Cage */}
      <AnimatePresence>
        {(stage === 'cage' || stage === 'parrot') && (
          <motion.div
            initial={{ scale: 0, opacity: 0, rotateY: -180 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: -200 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute"
          >
            <svg width="240" height="320" viewBox="0 0 240 320" fill="none">
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFD700"/>
                  <stop offset="50%" stopColor="#FFC125"/>
                  <stop offset="100%" stopColor="#B8860B"/>
                </linearGradient>
                <linearGradient id="goldGradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DAA520"/>
                  <stop offset="100%" stopColor="#8B6914"/>
                </linearGradient>
              </defs>
              {/* Hook at top */}
              <path d="M120 5 Q130 5 130 15 L130 25" stroke="url(#goldGradient)" strokeWidth="4" fill="none"/>
              <circle cx="120" cy="5" r="4" fill="url(#goldGradient)"/>
              {/* Top ring */}
              <ellipse cx="120" cy="30" rx="12" ry="6" stroke="url(#goldGradient)" strokeWidth="4" fill="none"/>
              {/* Dome top - decorative cap */}
              <ellipse cx="120" cy="45" rx="20" ry="10" fill="url(#goldGradient)"/>
              {/* Cage dome - curved bars going up */}
              {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((angle, i) => (
                <motion.path
                  key={`dome-${i}`}
                  d={`M${120 + Math.sin(angle * Math.PI / 180) * 85} 90 Q${120 + Math.sin(angle * Math.PI / 180) * 40} 55 120 45`}
                  stroke="url(#goldGradient)"
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                />
              ))}
              {/* Vertical bars */}
              {[35, 55, 75, 95, 120, 145, 165, 185, 205].map((x, i) => (
                <motion.line 
                  key={`bar-${i}`}
                  x1={x} 
                  y1="90" 
                  x2={x} 
                  y2="270" 
                  stroke="url(#goldGradient)" 
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.05 }}
                />
              ))}
              {/* Horizontal rings */}
              {[90, 140, 190, 240].map((y, i) => (
                <motion.ellipse
                  key={`ring-${i}`}
                  cx="120"
                  cy={y}
                  rx="85"
                  ry="15"
                  stroke="url(#goldGradient)"
                  strokeWidth="3"
                  fill="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                />
              ))}
              {/* Base platform */}
              <ellipse cx="120" cy="270" rx="90" ry="18" fill="url(#goldGradientDark)"/>
              <ellipse cx="120" cy="275" rx="90" ry="18" stroke="url(#goldGradient)" strokeWidth="3" fill="none"/>
              {/* Decorative feet */}
              <circle cx="50" cy="290" r="8" fill="url(#goldGradient)"/>
              <circle cx="120" cy="295" r="8" fill="url(#goldGradient)"/>
              <circle cx="190" cy="290" r="8" fill="url(#goldGradient)"/>
              {/* Perch inside cage */}
              <line x1="60" y1="220" x2="180" y2="220" stroke="url(#goldGradientDark)" strokeWidth="5"/>
              <circle cx="60" cy="220" r="4" fill="url(#goldGradient)"/>
              <circle cx="180" cy="220" r="4" fill="url(#goldGradient)"/>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mystical Parrot - starts inside cage, then flies out */}
      <AnimatePresence>
        {(stage === 'cage' || stage === 'parrot' || stage === 'deck' || stage === 'pick') && (
          <motion.div
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
            animate={{ 
              x: stage === 'pick' ? -150 : (stage === 'deck' ? 100 : 0), 
              y: stage === 'pick' ? 50 : (stage === 'deck' ? 0 : -20),
              opacity: stage === 'cage' ? 0.8 : 1,
              scale: (stage === 'cage' || stage === 'parrot') ? 0.55 : 1,
              rotate: stage === 'pick' ? 15 : 0
            }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute z-10"
          >
            <svg width="180" height="220" viewBox="0 0 180 220" fill="none">
              {/* Shadow under parrot */}
              <ellipse cx="90" cy="210" rx="40" ry="8" fill="rgba(0,0,0,0.1)"/>
              
              {/* Tail feathers - long and flowing */}
              <motion.g
                animate={{ rotate: stage === 'pick' ? [0, 5, -5, 0] : 0 }}
                transition={{ duration: 0.3, repeat: stage === 'pick' ? 3 : 0 }}
                style={{ transformOrigin: '90px 140px' }}
              >
                <path d="M55 145 C45 170, 30 190, 25 220" stroke="url(#tailRed)" strokeWidth="12" strokeLinecap="round" fill="none"/>
                <path d="M65 148 C58 175, 50 195, 45 225" stroke="url(#tailOrange)" strokeWidth="10" strokeLinecap="round" fill="none"/>
                <path d="M78 150 C75 180, 72 200, 70 230" stroke="url(#tailYellow)" strokeWidth="9" strokeLinecap="round" fill="none"/>
                <path d="M92 150 C95 180, 98 200, 100 225" stroke="url(#tailGreen)" strokeWidth="9" strokeLinecap="round" fill="none"/>
                <path d="M105 148 C115 175, 125 195, 135 220" stroke="url(#tailBlue)" strokeWidth="10" strokeLinecap="round" fill="none"/>
                <path d="M115 145 C130 170, 145 190, 155 215" stroke="url(#tailPurple)" strokeWidth="8" strokeLinecap="round" fill="none"/>
              </motion.g>
              
              {/* Body */}
              <ellipse cx="90" cy="115" rx="45" ry="55" fill="url(#bodyGreen)"/>
              {/* Chest highlight */}
              <ellipse cx="95" cy="105" rx="30" ry="40" fill="url(#chestLight)"/>
              
              {/* Wing - folded */}
              <path d="M50 85 Q25 110, 35 145 Q50 150, 65 140 Q55 115, 60 90 Z" fill="url(#wingBlue)"/>
              <path d="M55 95 Q35 115, 42 138 Q52 142, 60 135 Q50 115, 55 100 Z" fill="url(#wingTeal)"/>
              
              {/* Head */}
              <circle cx="100" cy="50" r="35" fill="url(#headGreen)"/>
              {/* Cheek patch */}
              <ellipse cx="115" cy="55" rx="12" ry="15" fill="#FFFEF0"/>
              
              {/* Eye - more detailed */}
              <ellipse cx="118" cy="45" rx="10" ry="11" fill="white"/>
              <circle cx="120" cy="45" r="6" fill="#1a1a1a"/>
              <circle cx="122" cy="43" r="2" fill="white"/>
              <path d="M108 42 Q118 38, 128 42" stroke="#333" strokeWidth="1.5" fill="none"/>
              
              {/* Beak - curved and realistic */}
              <path d="M135 48 C150 50, 155 55, 145 62 C140 65, 135 60, 135 55 Z" fill="#2D2D2D"/>
              <path d="M135 55 C145 58, 148 62, 140 66 C136 68, 133 65, 135 60 Z" fill="#1A1A1A"/>
              {/* Beak nostril */}
              <circle cx="140" cy="52" r="1.5" fill="#444"/>
              
              {/* Crest feathers - more elaborate */}
              <path d="M80 20 Q70 -5, 85 15" stroke="url(#crestYellow)" strokeWidth="6" strokeLinecap="round" fill="none"/>
              <path d="M88 18 Q82 -8, 95 12" stroke="url(#crestOrange)" strokeWidth="5" strokeLinecap="round" fill="none"/>
              <path d="M96 17 Q95 -5, 105 15" stroke="url(#crestRed)" strokeWidth="5" strokeLinecap="round" fill="none"/>
              <path d="M75 22 Q60 5, 78 20" stroke="url(#crestYellow)" strokeWidth="4" strokeLinecap="round" fill="none"/>
              
              {/* Feet on perch */}
              <path d="M70 168 L65 175 M70 168 L70 176 M70 168 L75 175" stroke="#555" strokeWidth="3" strokeLinecap="round"/>
              <path d="M110 168 L105 175 M110 168 L110 176 M110 168 L115 175" stroke="#555" strokeWidth="3" strokeLinecap="round"/>
              
              <defs>
                <linearGradient id="bodyGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4ADE80"/>
                  <stop offset="100%" stopColor="#16A34A"/>
                </linearGradient>
                <linearGradient id="headGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#86EFAC"/>
                  <stop offset="100%" stopColor="#22C55E"/>
                </linearGradient>
                <linearGradient id="chestLight" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#BBF7D0" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#4ADE80" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="wingBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6"/>
                  <stop offset="100%" stopColor="#1D4ED8"/>
                </linearGradient>
                <linearGradient id="wingTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2DD4BF"/>
                  <stop offset="100%" stopColor="#0D9488"/>
                </linearGradient>
                <linearGradient id="tailRed" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#EF4444"/>
                  <stop offset="100%" stopColor="#DC2626"/>
                </linearGradient>
                <linearGradient id="tailOrange" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#F97316"/>
                  <stop offset="100%" stopColor="#EA580C"/>
                </linearGradient>
                <linearGradient id="tailYellow" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FACC15"/>
                  <stop offset="100%" stopColor="#EAB308"/>
                </linearGradient>
                <linearGradient id="tailGreen" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#4ADE80"/>
                  <stop offset="100%" stopColor="#22C55E"/>
                </linearGradient>
                <linearGradient id="tailBlue" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA"/>
                  <stop offset="100%" stopColor="#3B82F6"/>
                </linearGradient>
                <linearGradient id="tailPurple" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#A78BFA"/>
                  <stop offset="100%" stopColor="#8B5CF6"/>
                </linearGradient>
                <linearGradient id="crestYellow" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#FACC15"/>
                  <stop offset="100%" stopColor="#FEF08A"/>
                </linearGradient>
                <linearGradient id="crestOrange" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#FB923C"/>
                  <stop offset="100%" stopColor="#FDBA74"/>
                </linearGradient>
                <linearGradient id="crestRed" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#F87171"/>
                  <stop offset="100%" stopColor="#FCA5A5"/>
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tarot Deck appearing */}
      <AnimatePresence>
        {(stage === 'deck' || stage === 'pick') && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute"
          >
            {/* Stack of cards */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 0 }}
                animate={{ 
                  y: stage === 'pick' && i === 0 ? -80 : 0,
                  rotate: stage === 'pick' && i === 0 ? 10 : i * 2,
                  x: stage === 'pick' && i === 0 ? 100 : 0
                }}
                transition={{ delay: stage === 'pick' ? 0.5 : 0, duration: 0.5 }}
                className="absolute"
                style={{ 
                  transform: `translateY(${-i * 3}px) rotate(${i * 2}deg)`,
                  zIndex: 5 - i 
                }}
              >
                <div className="w-24 h-36 rounded-lg bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 border-2 border-amber-400 shadow-lg flex items-center justify-center">
                  <div className="w-20 h-32 border border-amber-300/50 rounded flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <path d="M20 5 L25 15 L35 17 L27 25 L29 35 L20 30 L11 35 L13 25 L5 17 L15 15 Z" 
                        fill="url(#starGold)" opacity="0.8"/>
                      <defs>
                        <linearGradient id="starGold" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFD700"/>
                          <stop offset="100%" stopColor="#B8860B"/>
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Golden sparkles - only render after mount to avoid hydration mismatch */}
      <AnimatePresence>
        {isMounted && stage !== 'complete' && (
          <>
            {SPARKLE_POSITIONS.map((pos, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: pos.x, 
                  y: pos.y,
                  opacity: 0,
                  scale: 0
                }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  rotate: 360
                }}
                transition={{ 
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
                className="absolute w-2 h-2 bg-amber-400 rounded-full"
                style={{ 
                  left: `${pos.left}%`,
                  top: `${pos.top}%`
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Title text */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: stage === 'deck' || stage === 'pick' ? 1 : 0, y: stage === 'deck' || stage === 'pick' ? 0 : 50 }}
        className="absolute bottom-20 text-center"
      >
        <h1 className="text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500">
          Mystic Parrot
        </h1>
        <p className="text-amber-600/70 mt-2 text-sm tracking-widest uppercase">
          Your Tarot Journey Begins
        </p>
      </motion.div>
    </div>
  );
}
