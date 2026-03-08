"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";

interface StatusIndicatorProps {
  status: "processing" | "completed" | "failed" | "initiated";
  size?: "sm" | "md" | "lg";
}

const statusConfig = {
  processing: {
    color: "bg-blue-500",
    icon: Clock,
    label: "Processing",
    animation: "spin",
  },
  completed: {
    color: "bg-accent",
    icon: CheckCircle2,
    label: "Completed",
    animation: "pulse",
  },
  failed: {
    color: "bg-red-500",
    icon: AlertCircle,
    label: "Failed",
    animation: "pulse-subtle",
  },
  initiated: {
    color: "bg-purple-500",
    icon: Clock,
    label: "Initiated",
    animation: "pulse-subtle",
  },
};

export default function StatusIndicator({
  status,
  size = "md",
}: StatusIndicatorProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <motion.div
      animate={{
        scale: config.animation === "pulse" ? [1, 1.1, 1] : undefined,
        rotate: config.animation === "spin" ? 360 : undefined,
      }}
      transition={{
        duration: config.animation === "spin" ? 2 : 2,
        repeat: Infinity,
        ease: "linear",
      }}
      className="inline-flex items-center justify-center"
    >
      <Icon className={`${sizeClasses[size]} ${config.color} text-white`} />
    </motion.div>
  );
}
