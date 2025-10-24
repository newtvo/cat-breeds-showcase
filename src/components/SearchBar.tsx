'use client';

import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Search cat breeds..." }: SearchBarProps) {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative">
        {/* Search icon */}
        <Search 
          size={20} 
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" 
        />
        
        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-12 py-4 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
          style={{
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid rgba(255, 158, 109, 0.2)',
            backdropFilter: 'blur(10px)',
          }}
        />
        
        {/* Clear button */}
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => onChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              <X size={18} className="text-gray-500" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      
      {/* Search suggestion */}
      {value && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-2 left-0 right-0 text-center"
        >
          <p className="text-sm text-gray-500">
            Searching for &quot;{value}&quot;
          </p>
        </motion.div>
      )}
    </div>
  );
}
