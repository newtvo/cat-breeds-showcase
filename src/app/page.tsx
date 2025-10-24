'use client';

import { useState, useEffect } from 'react';
import { Cat, Loader2 } from 'lucide-react';
import BreedCard from '@/components/BreedCard';
import SearchBar from '@/components/SearchBar';
import { getAllBreeds } from '@/lib/catApi';
import { Breed } from '@/lib/types';

export default function Home() {
  const [breeds, setBreeds] = useState<Breed[]>([]);
  const [filteredBreeds, setFilteredBreeds] = useState<Breed[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all breeds on mount
  useEffect(() => {
    async function fetchBreeds() {
      try {
        setLoading(true);
        const data = await getAllBreeds();
        setBreeds(data);
        setFilteredBreeds(data);
      } catch (err) {
        setError('Failed to load cat breeds. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBreeds();
  }, []);

  // Filter breeds based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredBreeds(breeds);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = breeds.filter(
      (breed) =>
        breed.name.toLowerCase().includes(query) ||
        breed.temperament?.toLowerCase().includes(query) ||
        breed.origin?.toLowerCase().includes(query)
    );
    setFilteredBreeds(filtered);
  }, [searchQuery, breeds]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-orange-100/50" style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500">
                <Cat size={28} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Cat Breeds Showcase</h1>
                <p className="text-sm text-gray-600">Discover your perfect feline friend</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {filteredBreeds.length} {filteredBreeds.length === 1 ? 'breed' : 'breeds'}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Search Bar */}
        <div className="mb-12">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by breed name, temperament, or origin..."
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 size={48} className="animate-spin text-orange-500 mb-4" />
            <p className="text-gray-600">Loading adorable cats...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="p-4 rounded-2xl bg-red-100 border border-red-200 max-w-md">
              <p className="text-red-700 text-center">{error}</p>
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredBreeds.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32">
            <Cat size={64} className="text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No breeds found</h3>
            <p className="text-gray-500">Try a different search term</p>
          </div>
        )}

        {/* Breed Grid */}
        {!loading && !error && filteredBreeds.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBreeds.map((breed, index) => (
              <BreedCard key={breed.id} breed={breed} index={index} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-24 py-8 border-t border-orange-100">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-600">
          <p>
            Powered by{' '}
            <a
              href="https://thecatapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              The Cat API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
