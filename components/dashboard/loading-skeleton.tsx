"use client";

import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export function TableLoadingSkeleton() {
  return (
    <div className="space-y-2 sm:space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-2 sm:gap-4 p-3 sm:p-4 rounded-lg bg-card/50"
        >
          <Skeleton className="h-3 sm:h-4 w-16 sm:w-24 rounded animate-shimmer" />
          <Skeleton className="h-3 sm:h-4 w-20 sm:w-32 rounded animate-shimmer" />
          <Skeleton className="h-3 sm:h-4 w-12 sm:w-20 rounded animate-shimmer ml-auto" />
          <Skeleton className="h-3 sm:h-4 w-12 sm:w-20 rounded animate-shimmer" />
          <Skeleton className="h-5 sm:h-6 w-12 sm:w-16 rounded-full animate-shimmer" />
        </motion.div>
      ))}
    </div>
  );
}

export function FormLoadingSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-2 sm:space-y-4">
        <Skeleton className="h-3 sm:h-4 w-16 sm:w-24 rounded" />
        <Skeleton className="h-8 sm:h-10 w-full rounded animate-shimmer" />
      </div>

      <div className="space-y-2 sm:space-y-4">
        <Skeleton className="h-3 sm:h-4 w-16 sm:w-24 rounded" />
        <Skeleton className="h-8 sm:h-10 w-full rounded animate-shimmer" />
      </div>

      <div className="space-y-2 sm:space-y-4">
        <Skeleton className="h-3 sm:h-4 w-16 sm:w-24 rounded" />
        <Skeleton className="h-8 sm:h-10 w-full rounded animate-shimmer" />
      </div>

      <Skeleton className="h-8 sm:h-10 w-full rounded" />
    </div>
  );
}

export function DetailLoadingSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 sm:gap-0">
        <div className="space-y-2">
          <Skeleton className="h-6 sm:h-8 w-32 sm:w-40 rounded animate-shimmer" />
          <Skeleton className="h-3 sm:h-4 w-24 sm:w-32 rounded animate-shimmer" />
        </div>
        <Skeleton className="h-7 sm:h-8 w-20 sm:w-24 rounded-full animate-shimmer" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="space-y-2 sm:space-y-3 p-3 sm:p-4 rounded-lg bg-card/50"
          >
            <Skeleton className="h-2 sm:h-3 w-10 sm:w-12 rounded animate-shimmer" />
            <Skeleton className="h-5 sm:h-6 w-16 sm:w-20 rounded animate-shimmer" />
            <Skeleton className="h-2 sm:h-3 w-12 sm:w-16 rounded animate-shimmer" />
          </motion.div>
        ))}
      </div>

      <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 rounded-lg bg-card/50">
        <Skeleton className="h-3 sm:h-4 w-20 sm:w-24 rounded animate-shimmer" />
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton
            key={i}
            className="h-10 sm:h-12 w-full rounded animate-shimmer"
          />
        ))}
      </div>
    </div>
  );
}

export function StatsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="space-y-2 sm:space-y-3 p-3 sm:p-4 rounded-lg bg-card/50"
        >
          <Skeleton className="h-2 sm:h-3 w-12 sm:w-16 rounded animate-shimmer" />
          <Skeleton className="h-6 sm:h-8 w-8 sm:w-12 rounded animate-shimmer" />
          <Skeleton className="h-3 sm:h-4 w-16 sm:w-20 rounded animate-shimmer" />
        </motion.div>
      ))}
    </div>
  );
}
