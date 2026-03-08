"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground truncate">
              PayRoute
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">
              Cross-Border Payment Operations Dashboard
            </p>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
