'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { TrendingUp, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface StatsCardsProps {
  stats?: {
    completed: number;
    processing: number;
    failed: number;
    volume: number;
  };
}

const defaultStats = {
  completed: 12,
  processing: 3,
  failed: 1,
  volume: 15240000,
};

export default function StatsCards({ stats = defaultStats }: StatsCardsProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const statItems = [
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      label: 'Processing',
      value: stats.processing,
      icon: Clock,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
    },
    {
      label: 'Failed',
      value: stats.failed,
      icon: AlertCircle,
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
    },
    {
      label: 'Volume (NGN)',
      value: (stats.volume / 1000000).toFixed(1) + 'M',
      icon: TrendingUp,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
    >
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="group"
          >
            <Card className="border-border p-3 sm:p-4 h-full bg-card/50 hover:bg-card transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold truncate">
                    {item.label}
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-foreground mt-1 truncate">
                    {item.value}
                  </p>
                </div>
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className={`${item.bgColor} p-2 sm:p-3 rounded-lg shrink-0`}
                >
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.color}`} />
                </motion.div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
