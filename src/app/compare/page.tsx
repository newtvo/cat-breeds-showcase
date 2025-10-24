'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, X, Plus, Heart, Activity, Baby, Dog, Sparkles, Home } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { getAllBreeds } from '@/lib/catApi';
import { Breed } from '@/lib/types';

function ComparePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [allBreeds, setAllBreeds] = useState<Breed[]>([]);
  const [selectedBreeds, setSelectedBreeds] = useState<Breed[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function loadBreeds() {
      const breeds = await getAllBreeds();
      setAllBreeds(breeds);

      // Load breeds from URL params
      const breedIds = searchParams.get('breeds')?.split(',') || [];
      const selected = breeds.filter((b) => breedIds.includes(b.id));
      setSelectedBreeds(selected);
    }
    loadBreeds();
  }, [searchParams]);

  const addBreed = (breed: Breed) => {
    if (selectedBreeds.length < 3 && !selectedBreeds.find((b) => b.id === breed.id)) {
      const newSelected = [...selectedBreeds, breed];
      setSelectedBreeds(newSelected);
      updateURL(newSelected);
      setIsSelecting(false);
      setSearchTerm('');
    }
  };

  const removeBreed = (breedId: string) => {
    const newSelected = selectedBreeds.filter((b) => b.id !== breedId);
    setSelectedBreeds(newSelected);
    updateURL(newSelected);
  };

  const updateURL = (breeds: Breed[]) => {
    const ids = breeds.map((b) => b.id).join(',');
    router.push(`/compare${ids ? `?breeds=${ids}` : ''}`);
  };

  const filteredBreeds = allBreeds.filter(
    (breed) =>
      !selectedBreeds.find((b) => b.id === breed.id) &&
      breed.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { key: 'affection_level', label: 'Affection Level', icon: Heart, color: 'cyan' },
    { key: 'energy_level', label: 'Energy Level', icon: Activity, color: 'purple' },
    { key: 'child_friendly', label: 'Child Friendly', icon: Baby, color: 'blue' },
    { key: 'dog_friendly', label: 'Dog Friendly', icon: Dog, color: 'green' },
    { key: 'intelligence', label: 'Intelligence', icon: Sparkles, color: 'cyan' },
    { key: 'adaptability', label: 'Adaptability', icon: Home, color: 'indigo' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <Navigation />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-3 font-display">Compare Breeds</h1>
          <p className="text-gray-600 dark:text-gray-400">Compare up to 3 cat breeds side by side</p>
        </div>

        {/* Breed Slots */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[0, 1, 2].map((index) => {
            const breed = selectedBreeds[index];
            
            return (
              <div key={index} className="relative">
                {breed ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700"
                  >
                    {/* Image */}
                    <div className="relative h-48 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-gray-700 dark:to-gray-800">
                      <Image
                        src={
                          breed.image?.url ||
                          (breed.reference_image_id
                            ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
                            : `https://api.dicebear.com/7.x/shapes/svg?seed=${breed.name}`)
                        }
                        alt={breed.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">{breed.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{breed.origin}</p>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeBreed(breed.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                    >
                      <X size={18} className="text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400" />
                    </button>
                  </motion.div>
                ) : (
                  <button
                    onClick={() => setIsSelecting(true)}
                    className="w-full h-full min-h-[320px] rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-cyan-400 dark:hover:border-cyan-500 bg-white dark:bg-gray-800 hover:bg-cyan-50 dark:hover:bg-cyan-900/10 transition-all flex flex-col items-center justify-center gap-3 group"
                  >
                    <Plus size={48} className="text-gray-400 dark:text-gray-600 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors" />
                    <p className="text-gray-600 dark:text-gray-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 font-medium">
                      Add Breed {index + 1}
                    </p>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        {selectedBreeds.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Characteristic</th>
                    {selectedBreeds.map((breed) => (
                      <th key={breed.id} className="px-6 py-4 text-center font-semibold">
                        {breed.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stats.map((stat, idx) => (
                    <tr key={stat.key} className={idx % 2 === 0 ? 'bg-gray-50 dark:bg-gray-900/50' : 'bg-white dark:bg-gray-800'}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <stat.icon size={18} className={`text-${stat.color}-500 dark:text-${stat.color}-400`} />
                          <span className="font-medium text-gray-700 dark:text-gray-300">{stat.label}</span>
                        </div>
                      </td>
                      {selectedBreeds.map((breed) => {
                        const value = (breed as any)[stat.key];
                        return (
                          <td key={breed.id} className="px-6 py-4 text-center">
                            {value !== undefined ? (
                              <div className="flex justify-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-3 h-3 rounded-full ${
                                      i < value ? `bg-${stat.color}-500` : 'bg-gray-200 dark:bg-gray-700'
                                    }`}
                                  />
                                ))}
                              </div>
                            ) : (
                              <span className="text-gray-400 dark:text-gray-600">N/A</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Description */}
                  <tr className="bg-white dark:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-gray-700 dark:text-gray-300">Description</td>
                    {selectedBreeds.map((breed) => (
                      <td key={breed.id} className="px-6 py-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">{breed.description}</p>
                      </td>
                    ))}
                  </tr>

                  {/* Temperament */}
                  <tr className="bg-gray-50 dark:bg-gray-900/50">
                    <td className="px-6 py-4 font-medium text-gray-700 dark:text-gray-300">Temperament</td>
                    {selectedBreeds.map((breed) => (
                      <td key={breed.id} className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {breed.temperament?.split(',').slice(0, 3).map((trait) => (
                            <span
                              key={trait.trim()}
                              className="px-2 py-1 text-xs font-medium rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300"
                            >
                              {trait.trim()}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Actions */}
                  <tr className="bg-white dark:bg-gray-800">
                    <td className="px-6 py-4 font-medium text-gray-700 dark:text-gray-300">Learn More</td>
                    {selectedBreeds.map((breed) => (
                      <td key={breed.id} className="px-6 py-4 text-center">
                        <Link
                          href={`/breed/${breed.id}`}
                          className="inline-block px-4 py-2 rounded-lg bg-cyan-500 text-white text-sm font-medium hover:bg-cyan-600 transition-colors"
                        >
                          View Details
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </main>

      {/* Breed Selection Modal */}
      {isSelecting && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden border border-gray-200 dark:border-gray-700"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Select a Breed</h2>
              <button
                onClick={() => {
                  setIsSelecting(false);
                  setSearchTerm('');
                }}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X size={24} className="text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Search */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <input
                type="text"
                placeholder="Search breeds..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:border-cyan-500 focus:ring-2 focus:ring-orange-200 dark:focus:ring-orange-800 outline-none transition-all"
                autoFocus
              />
            </div>

            {/* Breed List */}
            <div className="overflow-y-auto max-h-96 p-6">
              <div className="grid grid-cols-2 gap-3">
                {filteredBreeds.slice(0, 20).map((breed) => (
                  <button
                    key={breed.id}
                    onClick={() => addBreed(breed)}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors text-left"
                  >
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 flex-shrink-0">
                      <Image
                        src={
                          breed.image?.url ||
                          (breed.reference_image_id
                            ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
                            : `https://api.dicebear.com/7.x/shapes/svg?seed=${breed.name}`)
                        }
                        alt={breed.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 dark:text-gray-200 truncate">{breed.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{breed.origin}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading comparison...</p>
        </div>
      </div>
    }>
      <ComparePageContent />
    </Suspense>
  );
}
