'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import SearchBar from '@/components/SearchBar';
import FilterBar, { FilterOptions } from '@/components/FilterBar';
import BreedCard from '@/components/BreedCard';
import SkeletonCard from '@/components/SkeletonCard';
import { getAllBreeds } from '@/lib/catApi';
import { Breed } from '@/lib/types';
import { Cat } from 'lucide-react';

export default function BreedsPage() {
  const [breeds, setBreeds] = useState<Breed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    temperament: '',
    energyLevel: '',
    origin: '',
    affectionLevel: '',
  });

  // Fetch breeds on mount
  useEffect(() => {
    async function fetchBreeds() {
      try {
        setLoading(true);
        const data = await getAllBreeds();
        setBreeds(data);
        setError(null);
      } catch (err) {
        setError('Failed to load cat breeds. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBreeds();
  }, []);

  // Extract unique temperaments and origins for filters
  const { availableTemperaments, availableOrigins } = useMemo(() => {
    const temperamentSet = new Set<string>();
    const originSet = new Set<string>();

    breeds.forEach((breed) => {
      if (breed.temperament) {
        breed.temperament.split(',').forEach((t) => temperamentSet.add(t.trim()));
      }
      if (breed.origin) {
        originSet.add(breed.origin);
      }
    });

    return {
      availableTemperaments: Array.from(temperamentSet).sort(),
      availableOrigins: Array.from(originSet).sort(),
    };
  }, [breeds]);

  // Filter and search breeds
  const filteredBreeds = useMemo(() => {
    return breeds.filter((breed) => {
      // Search filter
      const matchesSearch =
        !searchQuery ||
        breed.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        breed.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        breed.temperament?.toLowerCase().includes(searchQuery.toLowerCase());

      // Temperament filter
      const matchesTemperament =
        !filters.temperament ||
        breed.temperament?.toLowerCase().includes(filters.temperament.toLowerCase());

      // Origin filter
      const matchesOrigin = !filters.origin || breed.origin === filters.origin;

      // Energy level filter
      const matchesEnergy =
        !filters.energyLevel || breed.energy_level === parseInt(filters.energyLevel);

      // Affection level filter
      const matchesAffection =
        !filters.affectionLevel || breed.affection_level === parseInt(filters.affectionLevel);

      return (
        matchesSearch &&
        matchesTemperament &&
        matchesOrigin &&
        matchesEnergy &&
        matchesAffection
      );
    });
  }, [breeds, searchQuery, filters]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilters({
      temperament: '',
      energyLevel: '',
      origin: '',
      affectionLevel: '',
    });
  };

  const hasActiveFilters =
    searchQuery ||
    filters.temperament ||
    filters.energyLevel ||
    filters.origin ||
    filters.affectionLevel;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center gap-3 mb-4 sm:mb-6"
          >
            <Cat className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-500 dark:text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-500 bg-clip-text text-transparent">
              All Cat Breeds
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4"
          >
            Explore our comprehensive collection of cat breeds from around the world
          </motion.p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 sm:mb-8 space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar
            onFilterChange={setFilters}
            availableTemperaments={availableTemperaments}
            availableOrigins={availableOrigins}
          />
        </div>

        {/* Results count */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 flex items-center justify-between"
          >
            <p className="text-gray-600 dark:text-gray-400">
              Found{' '}
              <span className="font-bold text-cyan-500 dark:text-cyan-400">
                {filteredBreeds.length}
              </span>{' '}
              {filteredBreeds.length === 1 ? 'breed' : 'breeds'}
            </p>

            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium transition-colors"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
              <Cat className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-red-600 dark:text-red-400 text-lg font-medium">{error}</p>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <SkeletonCard key={i} index={i} />
            ))}
          </div>
        )}

        {/* Breeds Grid */}
        {!loading && !error && filteredBreeds.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredBreeds.map((breed, index) => (
              <BreedCard key={breed.id} breed={breed} index={index} />
            ))}
          </motion.div>
        )}

        {/* No Results */}
        {!loading && !error && filteredBreeds.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
              <Cat className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No breeds found matching your criteria
            </p>
            <button
              onClick={handleClearFilters}
              className="mt-4 px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
            >
              Clear Filters
            </button>
          </motion.div>
        )}

        {/* Back to top button */}
        {!loading && filteredBreeds.length > 6 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 dark:from-cyan-500 dark:to-blue-600 text-white shadow-lg accent-glow hover:shadow-xl transition-all z-40"
            aria-label="Back to top"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </motion.button>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">
            Data provided by{' '}
            <a
              href="https://thecatapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 dark:text-cyan-400 hover:underline"
            >
              The Cat API
            </a>
          </p>
          <p className="text-sm">Made with ❤️ for cat lovers everywhere</p>
        </div>
      </footer>
    </div>
  );
}
