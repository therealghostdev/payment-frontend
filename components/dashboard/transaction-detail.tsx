"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Copy,
  Calendar,
  Users,
  TrendingUp,
  DollarSign,
} from "lucide-react";

interface TransactionDetailProps {
  transactionId: string;
}

const STATUS_CONFIG = {
  processing: {
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/50",
    icon: Clock,
    label: "Processing",
  },
  completed: {
    badge: "bg-accent/20 text-accent border-accent/50",
    icon: CheckCircle2,
    label: "Completed",
  },
  failed: {
    badge: "bg-red-500/20 text-red-300 border-red-500/50",
    icon: AlertCircle,
    label: "Failed",
  },
  initiated: {
    badge: "bg-purple-500/20 text-purple-300 border-purple-500/50",
    icon: Clock,
    label: "Initiated",
  },
};

export default function TransactionDetail({
  transactionId,
}: TransactionDetailProps) {
  const [transaction, setTransaction] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransaction();
  }, [transactionId]);

  const fetchTransaction = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/payments/${transactionId}`);
      if (response.ok) {
        const data = await response.json();
        setTransaction(data);
      }
    } catch (error) {
      console.error("Failed to fetch transaction:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!transaction) {
    return (
      <Card className="border-border p-6 text-center">
        <p className="text-muted-foreground">Transaction not found</p>
      </Card>
    );
  }

  const config =
    STATUS_CONFIG[transaction.status as keyof typeof STATUS_CONFIG] ||
    STATUS_CONFIG.initiated;
  const StatusIcon = config.icon;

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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              Transaction Details
            </h2>
            <div className="flex items-center gap-2 flex-wrap">
              <code className="text-xs sm:text-sm font-mono bg-secondary/50 px-2 py-1 rounded text-accent truncate">
                {transaction.reference}
              </code>
              <button
                title="copy"
                type="button"
                onClick={() => copyToClipboard(transaction.reference)}
                className="p-1 hover:bg-secondary/50 rounded shrink-0"
              >
                <Copy className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`${config.badge} gap-1.5 text-xs sm:text-base py-1.5 sm:py-2 px-3 sm:px-4 flex-shrink-0`}
          >
            <StatusIcon className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">{config.label}</span>
          </Badge>
        </div>
      </motion.div>

      {/* Main Info Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4"
      >
        {/* Source */}
        <Card className="border-border p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase">
              Sender
            </span>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-foreground text-sm sm:text-base truncate">
              {transaction.sender_name}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground truncate">
              {transaction.sender_email}
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {transaction.source_currency}{" "}
              {transaction.source_amount?.toFixed(2)}
            </div>
          </div>
        </Card>

        {/* FX Rate */}
        <Card className="border-border p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase">
              FX Rate
            </span>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-accent text-base sm:text-lg">
              {transaction.fx_rate?.toFixed(6)}
            </div>
            <div className="text-xs text-muted-foreground">
              {transaction.source_currency} → {transaction.destination_currency}
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Quote expires:{" "}
              {new Date(transaction.fx_quote_expires_at).toLocaleDateString()}
            </div>
          </div>
        </Card>

        {/* Recipient */}
        <Card className="border-border p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground uppercase">
              Recipient
            </span>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-foreground text-sm sm:text-base truncate">
              {transaction.recipient_name}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground truncate">
              {transaction.recipient_email}
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {transaction.destination_currency}{" "}
              {transaction.destination_amount?.toFixed(2)}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Timeline */}
      <motion.div variants={itemVariants}>
        <Card className="border-border p-4 sm:p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm sm:text-base">
            <Calendar className="w-4 h-4" />
            Transaction Timeline
          </h3>
          <div className="space-y-4">
            {transaction.status_timeline &&
            transaction.status_timeline.length > 0 ? (
              transaction.status_timeline.map((entry: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                      className="w-3 h-3 rounded-full bg-accent"
                    />
                    {index < (transaction.status_timeline?.length || 0) - 1 && (
                      <div className="w-0.5 h-12 bg-border mt-2" />
                    )}
                  </div>
                  <div className="pt-1 pb-4">
                    <div className="font-medium text-foreground capitalize">
                      {entry.status}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleString()}
                    </div>
                    {entry.notes && (
                      <div className="text-sm text-muted-foreground mt-1">
                        {entry.notes}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">
                No timeline events available
              </p>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Ledger Entries */}
      <motion.div variants={itemVariants}>
        <Card className="border-border p-4 sm:p-6 overflow-hidden">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm sm:text-base">
            <DollarSign className="w-4 h-4" />
            Ledger Entries
          </h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-semibold text-xs sm:text-sm">
                    Account
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-xs sm:text-sm">
                    Debit
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-xs sm:text-sm">
                    Credit
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-xs sm:text-sm">
                    Balance
                  </TableHead>
                  <TableHead className="text-muted-foreground font-semibold text-xs sm:text-sm">
                    Date
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transaction.ledger_entries &&
                transaction.ledger_entries.length > 0 ? (
                  transaction.ledger_entries.map(
                    (entry: any, index: number) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-border hover:bg-secondary/50 transition-colors"
                      >
                        <TableCell className="font-mono text-xs sm:text-sm">
                          {entry.account_id}
                        </TableCell>
                        <TableCell className="text-red-400 font-mono text-xs sm:text-sm">
                          {entry.debit ? `${entry.debit.toFixed(2)}` : "-"}
                        </TableCell>
                        <TableCell className="text-accent font-mono text-xs sm:text-sm">
                          {entry.credit ? `${entry.credit.toFixed(2)}` : "-"}
                        </TableCell>
                        <TableCell className="font-mono text-xs sm:text-sm">
                          {entry.balance?.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm text-muted-foreground">
                          {new Date(entry.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </TableCell>
                      </motion.tr>
                    ),
                  )
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4">
                      <p className="text-muted-foreground text-sm">
                        No ledger entries available
                      </p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </motion.div>

      {/* Additional Info */}
      <motion.div variants={itemVariants}>
        <Card className="border-border p-4 sm:p-6 space-y-4">
          <h3 className="font-semibold text-foreground text-sm sm:text-base">
            Additional Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <div className="text-xs font-medium text-muted-foreground uppercase mb-1">
                Provider Reference
              </div>
              <code className="text-xs sm:text-sm font-mono bg-secondary/50 px-2 py-1 rounded text-accent truncate block">
                {transaction.provider_reference || "N/A"}
              </code>
            </div>
            <div>
              <div className="text-xs font-medium text-muted-foreground uppercase mb-1">
                Created
              </div>
              <div className="text-xs sm:text-sm text-foreground">
                {new Date(transaction.created_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
