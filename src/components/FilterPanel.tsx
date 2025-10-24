'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface FilterOptions {
  temperaments: string[];
  origins: string[];
  energyLevel: [number, number];
  affectionLevel: [number, number];
  childFriendly: boolean | null;
  dogFriendly: boolean | null;
}

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  availableTemperaments: string[];
  availableOrigins: string[];
}

export default function FilterPanel({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  availableTemperaments,
  availableOrigins,
}: FilterPanelProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    temperament: true,
    origin: false,
    energy: false,
    affection: false,
    compatibility: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const clearFilters = () => {
    onFilterChange({
      temperaments: [],
      origins: [],
      energyLevel: [0, 5],
      affectionLevel: [0, 5],
      childFriendly: null,
      dogFriendly: null,
    });
  };

  const hasActiveFilters = 
    filters.temperaments.length > 0 ||
    filters.origins.length > 0 ||
    filters.energyLevel[0] > 0 ||
    filters.energyLevel[1] < 5 ||
    filters.affectionLevel[0] > 0 ||
    filters.affectionLevel[1] < 5 ||
    filters.childFriendly !== null ||
    filters.dogFriendly !== null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Filter size={24} className="text-orange-500" />
                  <h2 className="text-2xl font-bold text-gray-800">Filters</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>
              
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Temperament */}
              <FilterSection
                title="Temperament"
                isOpen={openSections.temperament}
                onToggle={() => toggleSection('temperament')}
              >
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {availableTemperaments.map((temp) => (
                    <label key={temp} className="flex items-center gap-3 cursor-pointer hover:bg-orange-50 p-2 rounded-lg transition-colors">
                      <input
                        type="checkbox"
                        checked={filters.temperaments.includes(temp)}
                        onChange={(e) => {
                          const newTemps = e.target.checked
                            ? [...filters.temperaments, temp]
                            : filters.temperaments.filter((t) => t !== temp);
                          onFilterChange({ ...filters, temperaments: newTemps });
                        }}
                        className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                      />
                      <span className="text-gray-700">{temp}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Origin */}
              <FilterSection
                title="Origin"
                isOpen={openSections.origin}
                onToggle={() => toggleSection('origin')}
              >
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {availableOrigins.map((origin) => (
                    <label key={origin} className="flex items-center gap-3 cursor-pointer hover:bg-orange-50 p-2 rounded-lg transition-colors">
                      <input
                        type="checkbox"
                        checked={filters.origins.includes(origin)}
                        onChange={(e) => {
                          const newOrigins = e.target.checked
                            ? [...filters.origins, origin]
                            : filters.origins.filter((o) => o !== origin);
                          onFilterChange({ ...filters, origins: newOrigins });
                        }}
                        className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                      />
                      <span className="text-gray-700">{origin}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Energy Level */}
              <FilterSection
                title="Energy Level"
                isOpen={openSections.energy}
                onToggle={() => toggleSection('energy')}
              >
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Min: {filters.energyLevel[0]}</span>
                    <span>Max: {filters.energyLevel[1]}</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="5"
                      value={filters.energyLevel[0]}
                      onChange={(e) =>
                        onFilterChange({
                          ...filters,
                          energyLevel: [parseInt(e.target.value), filters.energyLevel[1]],
                        })
                      }
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="5"
                      value={filters.energyLevel[1]}
                      onChange={(e) =>
                        onFilterChange({
                          ...filters,
                          energyLevel: [filters.energyLevel[0], parseInt(e.target.value)],
                        })
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Affection Level */}
              <FilterSection
                title="Affection Level"
                isOpen={openSections.affection}
                onToggle={() => toggleSection('affection')}
              >
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Min: {filters.affectionLevel[0]}</span>
                    <span>Max: {filters.affectionLevel[1]}</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="5"
                      value={filters.affectionLevel[0]}
                      onChange={(e) =>
                        onFilterChange({
                          ...filters,
                          affectionLevel: [parseInt(e.target.value), filters.affectionLevel[1]],
                        })
                      }
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="5"
                      value={filters.affectionLevel[1]}
                      onChange={(e) =>
                        onFilterChange({
                          ...filters,
                          affectionLevel: [filters.affectionLevel[0], parseInt(e.target.value)],
                        })
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Compatibility */}
              <FilterSection
                title="Compatibility"
                isOpen={openSections.compatibility}
                onToggle={() => toggleSection('compatibility')}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <span className="text-gray-700">Child Friendly</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          onFilterChange({
                            ...filters,
                            childFriendly: filters.childFriendly === true ? null : true,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.childFriendly === true
                            ? 'bg-orange-500 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() =>
                          onFilterChange({
                            ...filters,
                            childFriendly: filters.childFriendly === false ? null : false,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.childFriendly === false
                            ? 'bg-orange-500 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <span className="text-gray-700">Dog Friendly</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          onFilterChange({
                            ...filters,
                            dogFriendly: filters.dogFriendly === true ? null : true,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.dogFriendly === true
                            ? 'bg-orange-500 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() =>
                          onFilterChange({
                            ...filters,
                            dogFriendly: filters.dogFriendly === false ? null : false,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          filters.dogFriendly === false
                            ? 'bg-orange-500 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </FilterSection>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Filter Section Component
function FilterSection({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-gray-200 pb-6">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between mb-3 group"
      >
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
          {title}
        </h3>
        <ChevronDown
          size={20}
          className={`text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
