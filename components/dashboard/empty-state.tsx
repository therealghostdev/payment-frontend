"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Send, ArrowRight } from "lucide-react";

interface EmptyStateProps {
  onCreatePayment?: () => void;
}

export default function EmptyState({ onCreatePayment }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <Card className="border-border p-6 sm:p-12 text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-4 sm:mb-6 flex justify-center"
        >
          <div className="rounded-full bg-accent/20 p-3 sm:p-4">
            <Send className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
          </div>
        </motion.div>

        <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-2">
          No Payments Yet
        </h3>
        <p className="text-xs sm:text-base text-muted-foreground mb-6 max-w-md mx-auto">
          Start sending payments to your international suppliers. Create your
          first payment to get started.
        </p>

        {onCreatePayment && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={onCreatePayment}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2 text-xs sm:text-sm h-9 sm:h-10"
            >
              Create Payment
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </Button>
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
}
