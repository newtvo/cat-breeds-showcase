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
      : '/placeholder-cat.jpg');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative rounded-2xl overflow-hidden backdrop-blur-xl cursor-pointer"
      style={{
        background: 'rgba(255, 158, 109, 0.05)',
        border: '1px solid rgba(255, 158, 109, 0.2)',
      }}
    >
      <Link href={`/breed/${breed.id}`}>
        {/* Image Container */}
        <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100">
          <Image
            src={imageUrl}
            alt={breed.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Favorite button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={(e) => {
              e.preventDefault();
              // TODO: Implement favorites
              console.log('Add to favorites:', breed.name);
            }}
          >
            <Heart size={18} className="text-orange-500" />
          </motion.button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Header */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-orange-600 transition-colors">
              {breed.name}
            </h3>
            
            {breed.origin && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin size={14} className="text-orange-500" />
                <span>{breed.origin}</span>
              </div>
            )}
          </div>

          {/* Temperament tags */}
          {breed.temperament && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {breed.temperament.split(',').slice(0, 3).map((trait) => (
                <span
                  key={trait.trim()}
                  className="px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700"
                >
                  {trait.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Description preview */}
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {breed.description}
          </p>

          {/* Stats bar */}
          {(breed.affection_level || breed.energy_level) && (
            <div className="mt-4 pt-4 border-t border-orange-100">
              <div className="grid grid-cols-2 gap-3 text-xs">
                {breed.affection_level && (
                  <div>
                    <div className="text-gray-500 mb-1">Affection</div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            i < breed.affection_level!
                              ? 'bg-orange-500'
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {breed.energy_level && (
                  <div>
                    <div className="text-gray-500 mb-1">Energy</div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            i < breed.energy_level!
                              ? 'bg-purple-500'
                              : 'bg-gray-200'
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

        {/* Hover glow effect */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at bottom, rgba(255, 158, 109, 0.3) 0%, transparent 70%)',
          }}
        />
      </Link>
    </motion.div>
  );
}
