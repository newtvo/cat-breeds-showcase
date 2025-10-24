'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Breed } from '@/lib/types';
import { MapPin, Heart } from 'lucide-react';

interface BreedCardProps {
  breed: Breed;
  index: number;
}

export default function BreedCard({ breed, index }: BreedCardProps) {
  // Get the image URL - use reference_image_id or fallback
  const imageUrl = breed.image?.url || 
    (breed.reference_image_id 
      ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
      : `https://api.dicebear.com/7.x/shapes/svg?seed=${breed.name}`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 hover:border-cyan-400 dark:hover:border-cyan-500 transition-all duration-300"
      style={{
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      }}
    >
      {/* Accent border on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <Link href={`/breed/${breed.id}`}>
        {/* Image Container */}
        <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          <Image
            src={imageUrl}
            alt={breed.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Favorite button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-cyan-400"
            onClick={(e) => {
              e.preventDefault();
              console.log('Add to favorites:', breed.name);
            }}
          >
            <Heart size={18} className="text-cyan-500" />
          </motion.button>
          
          {/* View badge on hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center justify-center gap-2 px-4 py-2 bg-cyan-500/90 backdrop-blur-sm rounded-full text-white font-medium text-sm">
              <span>View Details</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          {/* Header */}
          <div className="mb-3">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-1.5 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
              {breed.name}
            </h3>
            
            {breed.origin && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                <MapPin size={14} className="text-cyan-500 dark:text-cyan-400 flex-shrink-0" />
                <span className="line-clamp-1">{breed.origin}</span>
              </div>
            )}
          </div>

          {/* Temperament tags */}
          {breed.temperament && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {breed.temperament.split(',').slice(0, 3).map((trait) => (
                <span
                  key={trait.trim()}
                  className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                >
                  {trait.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Description preview */}
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4">
            {breed.description}
          </p>

          {/* Stats bar */}
          {(breed.affection_level || breed.energy_level) && (
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
              <div className="grid grid-cols-2 gap-3 text-xs">
                {breed.affection_level && (
                  <div>
                    <div className="text-gray-500 dark:text-gray-400 mb-1.5 font-medium">Affection</div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 flex-1 rounded-full transition-all ${
                            i < breed.affection_level!
                              ? 'bg-cyan-500 dark:bg-cyan-400'
                              : 'bg-gray-200 dark:bg-gray-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {breed.energy_level && (
                  <div>
                    <div className="text-gray-500 dark:text-gray-400 mb-1.5 font-medium">Energy</div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 flex-1 rounded-full transition-all ${
                            i < breed.energy_level!
                              ? 'bg-purple-500 dark:bg-purple-400'
                              : 'bg-gray-200 dark:bg-gray-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
