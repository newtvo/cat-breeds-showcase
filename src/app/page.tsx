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

export default function HomePage() {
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
        breed.temperament.split(',').forEach((t) => {
          temperamentSet.add(t.trim());
        });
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
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = breed.name.toLowerCase().includes(query);
        const matchesDescription = breed.description.toLowerCase().includes(query);
        const matchesTemperament = breed.temperament?.toLowerCase().includes(query);
        
        if (!matchesName && !matchesDescription && !matchesTemperament) {
          return false;
        }
      }

      // Temperament filter
      if (filters.temperament) {
        if (!breed.temperament?.includes(filters.temperament)) {
          return false;
        }
      }

      // Energy level filter
      if (filters.energyLevel) {
        const level = parseInt(filters.energyLevel);
        if (breed.energy_level !== level) {
          return false;
        }
      }

      // Origin filter
      if (filters.origin) {
        if (breed.origin !== filters.origin) {
          return false;
        }
      }

      // Affection level filter
      if (filters.affectionLevel) {
        const level = parseInt(filters.affectionLevel);
        if (breed.affection_level !== level) {
          return false;
        }
      }

      return true;
    });
  }, [breeds, searchQuery, filters]);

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
            className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mb-4 sm:mb-6"
          >
            <div className="p-2.5 sm:p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl sm:rounded-2xl shadow-lg accent-glow">
              <Cat className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent font-display">
              Discover Cat Breeds
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4"
          >
            Explore the wonderful world of cats! Learn about different breeds, their temperaments, 
            and find your perfect feline companion.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 sm:mb-8"
        >
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name, temperament, or description..."
          />
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6 sm:mb-8"
        >
          <FilterBar
            onFilterChange={setFilters}
            availableTemperaments={availableTemperaments}
            availableOrigins={availableOrigins}
          />
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, index) => (
              <SkeletonCard key={index} index={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 px-6 py-4 rounded-2xl text-center">
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Results Count */}
        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <p className="text-gray-600 dark:text-gray-400">
              Showing <span className="font-semibold text-cyan-500 dark:text-cyan-400">{filteredBreeds.length}</span> of{' '}
              <span className="font-semibold">{breeds.length}</span> breeds
            </p>
          </motion.div>
        )}

        {/* Breeds Grid */}
        {!loading && !error && filteredBreeds.length === 0 && (
          <div className="text-center py-20">
            <Cat className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-2">No breeds found</p>
            <p className="text-gray-400 dark:text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}

        {!loading && !error && filteredBreeds.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBreeds.map((breed, index) => (
              <BreedCard key={breed.id} breed={breed} index={index} />
            ))}
          </div>
        )}

        {/* Back to Top Button */}
        {filteredBreeds.length > 6 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 p-3 sm:p-4 bg-gradient-to-br from-cyan-400 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all accent-glow z-40"
            aria-label="Back to top"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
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
      <footer className="mt-12 sm:mt-16 py-6 sm:py-8 border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2 text-sm sm:text-base">
            Powered by{' '}
            <a
              href="https://thecatapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 hover:text-cyan-400 dark:text-cyan-400 dark:hover:text-cyan-300 font-semibold"
            >
              The Cat API
            </a>
          </p>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} Cat Breeds Showcase. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
