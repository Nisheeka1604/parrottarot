'use client';

import { motion } from 'framer-motion';

interface SpreadSelectorProps {
  onSelect: (count: 1 | 3 | 5) => void;
}

const spreads = [
  {
    count: 1 as const,
    name: 'Quick Insight',
    description: 'A single card for immediate guidance',
    icon: (
      <div className="flex justify-center">
        <div className="w-8 h-12 bg-gradient-to-br from-indigo-600 to-purple-700 rounded border border-amber-400"/>
      </div>
    )
  },
  {
    count: 3 as const,
    name: 'Past–Present–Future',
    description: 'Understand your journey through time',
    icon: (
      <div className="flex justify-center gap-1">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-6 h-10 bg-gradient-to-br from-indigo-600 to-purple-700 rounded border border-amber-400"/>
        ))}
      </div>
    )
  },
  {
    count: 5 as const,
    name: 'Deep Reading',
    description: 'A comprehensive exploration of your situation',
    icon: (
      <div className="flex flex-col items-center gap-1">
        <div className="flex gap-1">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-5 h-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded border border-amber-400"/>
          ))}
        </div>
        <div className="flex gap-1">
          {[3, 4].map(i => (
            <div key={i} className="w-5 h-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded border border-amber-400"/>
          ))}
        </div>
      </div>
    )
  }
];

export default function SpreadSelector({ onSelect }: SpreadSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto px-4"
    >
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 mb-3"
        >
          Choose Your Spread
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-amber-700/70 text-sm md:text-base"
        >
          How deep would you like to explore?
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {spreads.map((spread, index) => (
          <motion.button
            key={spread.count}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.15 }}
            whileHover={{ 
              scale: 1.03, 
              y: -5,
              boxShadow: '0 20px 40px rgba(251, 191, 36, 0.2)'
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(spread.count)}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 shadow-lg hover:shadow-amber-200/50"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-100/0 to-amber-200/0 group-hover:from-amber-100/50 group-hover:to-amber-200/30 transition-all duration-300"/>
            
            {/* Content */}
            <div className="relative">
              {/* Card Icon */}
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {spread.icon}
              </div>

              {/* Count badge */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {spread.count}
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif text-indigo-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                {spread.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-indigo-600/70">
                {spread.description}
              </p>

              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-amber-300 rounded-tl opacity-0 group-hover:opacity-100 transition-opacity"/>
              <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-amber-300 rounded-tr opacity-0 group-hover:opacity-100 transition-opacity"/>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-amber-300 rounded-bl opacity-0 group-hover:opacity-100 transition-opacity"/>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-amber-300 rounded-br opacity-0 group-hover:opacity-100 transition-opacity"/>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Decorative parrot hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center"
      >
        <p className="text-amber-600/50 text-xs italic">
          🦜 The parrot awaits your choice...
        </p>
      </motion.div>
    </motion.div>
  );
}
