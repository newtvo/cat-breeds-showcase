'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { getBreedById, getBreedImages } from '@/lib/catApi';
import { Breed, CatImage } from '@/lib/types';

export default function BreedDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [breed, setBreed] = useState<Breed | null>(null);
  const [images, setImages] = useState<CatImage[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchBreedDetails = async () => {
      try {
        setLoading(true);
        const breedId = params.id as string;
        
        // Fetch breed details
        const breedData = await getBreedById(breedId);
        setBreed(breedData);

        // Fetch breed images
        const breedImages = await getBreedImages(breedId, 10);
        setImages(breedImages);

        // Check if breed is favorited
        const favorites = JSON.parse(localStorage.getItem('favoriteBreeds') || '[]');
        setIsFavorite(favorites.includes(breedId));
      } catch (error) {
        console.error('Error fetching breed details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchBreedDetails();
    }
  }, [params.id]);

  const toggleFavorite = () => {
    const breedId = params.id as string;
    const favorites = JSON.parse(localStorage.getItem('favoriteBreeds') || '[]');
    
    if (isFavorite) {
      const updated = favorites.filter((id: string) => id !== breedId);
      localStorage.setItem('favoriteBreeds', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favorites.push(breedId);
      localStorage.setItem('favoriteBreeds', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading breed details...</div>
      </div>
    );
  }

  if (!breed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl text-gray-600 mb-4">Breed not found</div>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-purple-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <button
            onClick={toggleFavorite}
            className="p-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
              }`}
            />
          </button>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-2xl shadow-xl overflow-hidden">
              <AnimatePresence mode="wait">
                {images.length > 0 && (
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={images[currentImageIndex].url}
                      alt={`${breed.name} - Image ${currentImageIndex + 1}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Gallery Controls */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? 'bg-white w-8'
                            : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.slice(0, 5).map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
                      index === currentImageIndex
                        ? 'ring-4 ring-orange-500'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={image.url}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Breed Information */}
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-2">{breed.name}</h1>
              <p className="text-xl text-gray-600">{breed.origin}</p>
            </div>

            {breed.description && (
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-orange-500" />
                  <h2 className="text-xl font-semibold">About</h2>
                </div>
                <p className="text-gray-700 leading-relaxed">{breed.description}</p>
              </div>
            )}

            {/* Temperament */}
            {breed.temperament && (
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-semibold mb-3">Temperament</h3>
                <div className="flex flex-wrap gap-2">
                  {breed.temperament.split(', ').map((trait) => (
                    <span
                      key={trait}
                      className="px-3 py-1 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 rounded-full text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Affection', value: breed.affection_level },
                { label: 'Energy', value: breed.energy_level },
                { label: 'Intelligence', value: breed.intelligence },
                { label: 'Child Friendly', value: breed.child_friendly },
                { label: 'Dog Friendly', value: breed.dog_friendly },
                { label: 'Grooming', value: breed.grooming },
                { label: 'Health Issues', value: breed.health_issues },
                { label: 'Social Needs', value: breed.social_needs },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{label}</div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 w-full rounded-full ${
                          value && i < value
                            ? 'bg-gradient-to-r from-cyan-400 to-blue-500'
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-3">
              <h3 className="text-lg font-semibold dark:text-gray-100 mb-4">Quick Facts</h3>
              {breed.life_span && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Life Span</span>
                  <span className="font-semibold dark:text-gray-200">{breed.life_span} years</span>
                </div>
              )}
              {breed.weight && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Weight</span>
                  <span className="font-semibold dark:text-gray-200">{breed.weight.metric} kg</span>
                </div>
              )}
              {breed.alt_names && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Also Known As</span>
                  <span className="font-semibold dark:text-gray-200">{breed.alt_names}</span>
                </div>
              )}
              {breed.country_code && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Country Code</span>
                  <span className="font-semibold dark:text-gray-200">{breed.country_code}</span>
                </div>
              )}
            </div>

            {/* Wikipedia Link */}
            {breed.wikipedia_url && (
              <a
                href={breed.wikipedia_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center rounded-xl shadow-lg hover:shadow-xl transition-shadow font-semibold"
              >
                Learn More on Wikipedia
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
