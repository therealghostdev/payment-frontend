"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { CheckCircle2, Clock, AlertCircle, ChevronRight } from "lucide-react";
import { useEndpoint } from "@/hooks/use-endpoint";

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

interface TransactionListProps {
  onSelectTransaction: (id: string) => void;
  refreshTrigger: number;
}

export default function TransactionList({
  onSelectTransaction,
  refreshTrigger,
}: TransactionListProps) {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { endpoint, state, data, status, error } = useEndpoint();

  useEffect(() => {
    fetchTransactions();
  }, [refreshTrigger]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const payload =
        statusFilter !== "all"
          ? { status: statusFilter, page: currentPage, limit: itemsPerPage }
          : { page: currentPage, limit: itemsPerPage };

      const result = await endpoint().getPayments(payload);

      if (result.state === "success" && result.data) {
        const response = result.data as {
          page: number;
          limit: number;
          total: number;
          data: any[];
        };

        setTransactions(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [statusFilter, currentPage]);

  const handleStatusChange = (value: string | null) => {
    setStatusFilter(value ?? "all");
    setCurrentPage(1);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  console.log(transactions, "is transa");

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Transactions
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Manage and monitor all cross-border payments
          </p>
        </div>
        <div className="w-full sm:w-40 shrink-0">
          <Select value={statusFilter} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Transactions</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="initiated">Initiated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Desktop Table View */}
      <Card className="border-border overflow-hidden hidden md:block">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="overflow-x-auto"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-semibold">
                  Reference
                </TableHead>
                <TableHead className="text-muted-foreground font-semibold">
                  From / To
                </TableHead>
                <TableHead className="text-muted-foreground font-semibold text-right">
                  Amount
                </TableHead>
                <TableHead className="text-muted-foreground font-semibold">
                  FX Rate
                </TableHead>
                <TableHead className="text-muted-foreground font-semibold">
                  Status
                </TableHead>
                <TableHead className="text-muted-foreground font-semibold">
                  Date
                </TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <motion.tr key={i} variants={item}>
                    <TableCell colSpan={7}>
                      <Skeleton className="h-8 w-full" />
                    </TableCell>
                  </motion.tr>
                ))
              ) : transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <p className="text-muted-foreground">
                      No transactions found
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((tx: any) => {
                  const config =
                    STATUS_CONFIG[tx.status as keyof typeof STATUS_CONFIG] ||
                    STATUS_CONFIG.initiated;
                  const Icon = config.icon;

                  return (
                    <motion.tr
                      key={tx.id}
                      variants={item}
                      className="border-border hover:bg-secondary/50 transition-colors cursor-pointer"
                      onClick={() => onSelectTransaction(tx.id)}
                    >
                      <TableCell className="font-mono text-sm text-accent">
                        {tx.reference}
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="font-medium">{tx.sender_name}</div>
                        <div className="text-xs text-muted-foreground">
                          → {tx.recipient_name}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {tx.source_currency} {tx.source_amount?.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="font-mono">
                          {tx.fx_rate?.toFixed(4)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`${config.badge} gap-1.5`}
                        >
                          <Icon className="w-3 h-3" />
                          {config.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(tx.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <motion.div
                          whileHover={{ x: 4 }}
                          className="text-muted-foreground"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </motion.div>
                      </TableCell>
                    </motion.tr>
                  );
                })
              )}
            </TableBody>
          </Table>
        </motion.div>
      </Card>

      {/* Mobile Card View */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="md:hidden space-y-3"
      >
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-lg" />
          ))
        ) : transactions.length === 0 ? (
          <Card className="border-border p-4 text-center">
            <p className="text-muted-foreground">No transactions found</p>
          </Card>
        ) : (
          transactions.map((tx: any) => {
            const config =
              STATUS_CONFIG[tx.status as keyof typeof STATUS_CONFIG] ||
              STATUS_CONFIG.initiated;
            const Icon = config.icon;

            return (
              <motion.div
                key={tx.id}
                variants={item}
                onClick={() => onSelectTransaction(tx.id)}
              >
                <Card className="border-border p-4 hover:bg-secondary/50 transition-colors cursor-pointer">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-mono text-xs text-accent truncate">
                          {tx.reference}
                        </div>
                        <div className="text-sm font-medium text-foreground mt-1">
                          {tx.sender_name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          → {tx.recipient_name}
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`${config.badge} gap-1 flex-shrink-0`}
                      >
                        <Icon className="w-3 h-3" />
                        <span className="hidden xs:inline">{config.label}</span>
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm border-t border-border pt-3">
                      <div>
                        <div className="text-xs text-muted-foreground">
                          Amount
                        </div>
                        <div className="font-semibold text-foreground">
                          {tx.source_currency} {tx.source_amount?.toFixed(2)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                          FX Rate
                        </div>
                        <div className="font-mono text-foreground">
                          {tx.fx_rate?.toFixed(4)}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                          Date
                        </div>
                        <div className="text-sm text-foreground">
                          {new Date(tx.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* Pagination */}
      {transactions.length > 0 && (
        <div className="flex justify-center overflow-x-auto">
          <Pagination>
            <PaginationContent className="gap-1 sm:gap-2">
              <PaginationPrevious
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`text-xs sm:text-sm ${
                  currentPage === 1 ? "pointer-events-none opacity-50" : ""
                }`}
              />
              <PaginationItem>
                <span className="text-xs sm:text-sm text-muted-foreground px-2">
                  Page {currentPage}
                </span>
              </PaginationItem>
              <PaginationNext
                onClick={() => setCurrentPage((p) => p + 1)}
                className="text-xs sm:text-sm"
              />
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
