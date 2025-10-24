'use client';

import { SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export interface FilterOptions {
  temperament: string;
  energyLevel: string;
  origin: string;
  affectionLevel: string;
}

interface FilterBarProps {
  onFilterChange: (filters: FilterOptions) => void;
  availableTemperaments: string[];
  availableOrigins: string[];
}

export default function FilterBar({
  onFilterChange,
  availableTemperaments,
  availableOrigins,
}: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    temperament: '',
    energyLevel: '',
    origin: '',
    affectionLevel: '',
  });

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters: FilterOptions = {
      temperament: '',
      energyLevel: '',
      origin: '',
      affectionLevel: '',
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== '');

  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-md hover:shadow-lg dark:shadow-gray-900/50 transition-shadow border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200"
        >
          <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-cyan-500 dark:bg-cyan-400 rounded-full" />
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg sm:rounded-xl hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors border border-red-200 dark:border-red-800"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Clear Filters</span>
            <span className="sm:hidden">Clear</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Temperament Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Temperament
                  </label>
                  <select
                    value={filters.temperament}
                    onChange={(e) => handleFilterChange('temperament', e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-800 dark:text-gray-200"
                  >
                    <option value="">All</option>
                    {availableTemperaments.map((temperament) => (
                      <option key={temperament} value={temperament}>
                        {temperament}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Energy Level Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Energy Level
                  </label>
                  <select
                    value={filters.energyLevel}
                    onChange={(e) => handleFilterChange('energyLevel', e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-800 dark:text-gray-200"
                  >
                    <option value="">All</option>
                    <option value="1">Low (1)</option>
                    <option value="2">Below Average (2)</option>
                    <option value="3">Average (3)</option>
                    <option value="4">Above Average (4)</option>
                    <option value="5">High (5)</option>
                  </select>
                </div>

                {/* Origin Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Origin
                  </label>
                  <select
                    value={filters.origin}
                    onChange={(e) => handleFilterChange('origin', e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-800 dark:text-gray-200"
                  >
                    <option value="">All</option>
                    {availableOrigins.map((origin) => (
                      <option key={origin} value={origin}>
                        {origin}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Affection Level Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Affection Level
                  </label>
                  <select
                    value={filters.affectionLevel}
                    onChange={(e) => handleFilterChange('affectionLevel', e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 text-gray-800 dark:text-gray-200"
                  >
                    <option value="">All</option>
                    <option value="1">Low (1)</option>
                    <option value="2">Below Average (2)</option>
                    <option value="3">Average (3)</option>
                    <option value="4">Above Average (4)</option>
                    <option value="5">High (5)</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
