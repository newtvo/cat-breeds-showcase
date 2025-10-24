'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Heart, Share2, MapPin, Clock, 
  Activity, Baby, Dog, Sparkles, Home, 
  Info, ChevronLeft, ChevronRight, Loader2
} from 'lucide-react';
import { getBreedById, getBreedImages } from '@/lib/catApi';
import { Breed, CatImage } from '@/lib/types';

export default function BreedDetailPage() {
  const params = useParams();
  const router = useRouter();
  const breedId = params.id as string;

  const [breed, setBreed] = useState<Breed | null>(null);
  const [images, setImages] = useState<CatImage[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  // Fetch breed data and images
  useEffect(() => {
    async function fetchBreedData() {
      try {
        setLoading(true);
        const [breedData, breedImages] = await Promise.all([
          getBreedById(breedId),
          getBreedImages(breedId, 8),
        ]);
        setBreed(breedData);
        setImages(breedImages);
        
        // Check if breed is in favorites
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setIsFavorite(favorites.includes(breedId));
      } catch (err) {
        setError('Failed to load breed information');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBreedData();
  }, [breedId]);

  // Toggle favorite
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      const updated = favorites.filter((id: string) => id !== breedId);
      localStorage.setItem('favorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favorites.push(breedId);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  // Share breed
  const handleShare = async () => {
    if (navigator.share && breed) {
      try {
        await navigator.share({
          title: breed.name,
          text: breed.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Navigation
  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-orange-500 mb-4 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400">Loading breed information...</p>
        </div>
      </div>
    );
  }

  if (error || !breed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error || 'Breed not found'}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const mainImage = images[selectedImageIndex]?.url || breed.image?.url || '/placeholder-cat.jpg';

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-orange-100/50 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back to Breeds</span>
            </button>
            
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleFavorite}
                className={`p-3 rounded-xl transition-colors ${
                  isFavorite 
                    ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                }`}
              >
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShare}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors"
              >
                <Share2 size={20} />
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white dark:bg-gray-800 mb-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={mainImage}
                    alt={breed.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors"
                  >
                    <ChevronLeft size={24} className="text-gray-800 dark:text-gray-200" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 transition-colors"
                  >
                    <ChevronRight size={24} className="text-gray-800 dark:text-gray-200" />
                  </button>
                </>
              )}

              {/* Image counter */}
              {images.length > 1 && (
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/70 dark:bg-black/80 text-white text-sm">
                  {selectedImageIndex + 1} / {images.length}
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, index) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      index === selectedImageIndex
                        ? 'border-orange-500 scale-105'
                        : 'border-transparent hover:border-orange-300 dark:hover:border-orange-600'
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={`${breed.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Breed Information */}
          <div>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-3 font-display">{breed.name}</h1>
              
              <div className="flex flex-wrap gap-3 mb-4">
                {breed.origin && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <MapPin size={18} className="text-orange-500 dark:text-orange-400" />
                    <span className="text-gray-700 dark:text-gray-300">{breed.origin}</span>
                  </div>
                )}
                
                {breed.life_span && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <Clock size={18} className="text-purple-500 dark:text-purple-400" />
                    <span className="text-gray-700 dark:text-gray-300">{breed.life_span} years</span>
                  </div>
                )}
              </div>

              {breed.temperament && (
                <div className="flex flex-wrap gap-2">
                  {breed.temperament.split(',').map((trait) => (
                    <span
                      key={trait.trim()}
                      className="px-3 py-1.5 text-sm font-medium rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
                    >
                      {trait.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mb-8 p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <Info size={20} className="text-orange-500 dark:text-orange-400" />
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">About</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{breed.description}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {breed.affection_level !== undefined && (
                <StatCard
                  icon={<Heart size={20} />}
                  label="Affection Level"
                  value={breed.affection_level}
                  color="red"
                />
              )}
              {breed.energy_level !== undefined && (
                <StatCard
                  icon={<Activity size={20} />}
                  label="Energy Level"
                  value={breed.energy_level}
                  color="purple"
                />
              )}
              {breed.child_friendly !== undefined && (
                <StatCard
                  icon={<Baby size={20} />}
                  label="Child Friendly"
                  value={breed.child_friendly}
                  color="blue"
                />
              )}
              {breed.dog_friendly !== undefined && (
                <StatCard
                  icon={<Dog size={20} />}
                  label="Dog Friendly"
                  value={breed.dog_friendly}
                  color="green"
                />
              )}
              {breed.intelligence !== undefined && (
                <StatCard
                  icon={<Sparkles size={20} />}
                  label="Intelligence"
                  value={breed.intelligence}
                  color="orange"
                />
              )}
              {breed.adaptability !== undefined && (
                <StatCard
                  icon={<Home size={20} />}
                  label="Adaptability"
                  value={breed.adaptability}
                  color="indigo"
                />
              )}
            </div>

            {/* Wikipedia Link */}
            {breed.wikipedia_url && (
              <a
                href={breed.wikipedia_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-center hover:from-orange-600 hover:to-amber-600 transition-all"
              >
                Learn More on Wikipedia
              </a>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    red: 'bg-red-500',
    purple: 'bg-purple-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    indigo: 'bg-indigo-500',
  };

  const lightBgMap: Record<string, string> = {
    red: 'bg-red-100 dark:bg-red-900/30',
    purple: 'bg-purple-100 dark:bg-purple-900/30',
    blue: 'bg-blue-100 dark:bg-blue-900/30',
    green: 'bg-green-100 dark:bg-green-900/30',
    orange: 'bg-orange-100 dark:bg-orange-900/30',
    indigo: 'bg-indigo-100 dark:bg-indigo-900/30',
  };

  const textColorMap: Record<string, string> = {
    red: 'text-red-600 dark:text-red-400',
    purple: 'text-purple-600 dark:text-purple-400',
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    orange: 'text-orange-600 dark:text-orange-400',
    indigo: 'text-indigo-600 dark:text-indigo-400',
  };

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      <div className={`inline-flex p-2 rounded-lg ${lightBgMap[color]} ${textColorMap[color]} mb-2`}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{label}</p>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i < value ? colorMap[color] : 'bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
