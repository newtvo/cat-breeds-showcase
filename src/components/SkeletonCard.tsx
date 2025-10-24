'use client';

import { motion } from 'framer-motion';

interface SkeletonCardProps {
  index: number;
}

export default function SkeletonCard({ index }: SkeletonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative rounded-2xl overflow-hidden backdrop-blur-xl bg-orange-50/50 dark:bg-gray-800/50 border border-orange-200/20 dark:border-gray-700"
    >
      {/* Image skeleton */}
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100 dark:from-gray-700 dark:to-gray-800 animate-pulse" />

      {/* Content skeleton */}
      <div className="p-5">
        {/* Title skeleton */}
        <div className="mb-3">
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded-lg w-3/4 mb-2 animate-pulse" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700/70 rounded-md w-1/2 animate-pulse" />
        </div>

        {/* Tags skeleton */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <div className="h-6 w-16 bg-orange-200 dark:bg-orange-900/30 rounded-full animate-pulse" />
          <div className="h-6 w-20 bg-orange-200 dark:bg-orange-900/30 rounded-full animate-pulse" />
          <div className="h-6 w-14 bg-orange-200 dark:bg-orange-900/30 rounded-full animate-pulse" />
        </div>

        {/* Description skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6 animate-pulse" />
        </div>

        {/* Stats skeleton */}
        <div className="mt-4 pt-4 border-t border-orange-100 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-2 animate-pulse" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-2 animate-pulse" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
