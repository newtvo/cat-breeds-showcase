'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { getAllBreeds } from '@/lib/catApi';
import { Breed } from '@/lib/types';
import BreedCard from '@/components/BreedCard';

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Breed[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      try {
        const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]');
        
        if (favoriteIds.length === 0) {
          setLoading(false);
          return;
        }

        const allBreeds = await getAllBreeds();
        const favoriteBreeds = allBreeds.filter((breed) =>
          favoriteIds.includes(breed.id)
        );
        
        setFavorites(favoriteBreeds);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();

    // Listen for storage changes
    const handleStorageChange = () => {
      loadFavorites();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const clearAllFavorites = () => {
    if (confirm('Are you sure you want to remove all favorites?')) {
      localStorage.setItem('favorites', '[]');
      setFavorites([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Title */}
        <div className="mb-8 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <Heart size={32} className="text-cyan-500 dark:text-cyan-400" fill="currentColor" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">My Favorite Breeds</h1>
          </motion.div>
          
          {favorites.length > 0 && (
            <button
              onClick={clearAllFavorites}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
            >
              <Trash2 size={18} />
              <span>Clear All</span>
            </button>
          )}
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {favorites.length === 0
            ? 'No favorites yet. Start exploring and save your favorite cat breeds!'
            : `You have ${favorites.length} favorite breed${favorites.length === 1 ? '' : 's'}`}
        </p>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading your favorites...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && favorites.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <Heart size={64} className="text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">No favorites yet</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Explore cat breeds and click the heart icon to save your favorites!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all"
            >
              Explore Breeds
            </Link>
          </motion.div>
        )}

        {/* Favorites Grid */}
        {!loading && favorites.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((breed, index) => (
              <BreedCard key={breed.id} breed={breed} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
