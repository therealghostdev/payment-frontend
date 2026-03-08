"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TransactionList from "@/components/dashboard/transaction-list";
import PaymentForm from "@/components/dashboard/payment-fom";
import TransactionDetail from "@/components/dashboard/transaction-detail";
import StatsCards from "@/components/dashboard/stat-cards";
import Header from "@/components/dashboard/header";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("list");
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(
    null,
  );
  const [transactions, setTransactions] = useState<any[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePaymentSubmitted = () => {
    setActiveTab("list");
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleSelectTransaction = (id: string) => {
    setSelectedTransaction(id);
    setActiveTab("detail");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-8 md:px-6 lg:px-8">
        {/* Stats Overview */}
        {activeTab === "list" && (
          <div className="mb-6 sm:mb-8">
            <StatsCards />
          </div>
        )}

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full flex flex-col"
        >
          <TabsList className="grid w-full grid-cols-3 mb-6 sm:mb-8 p-1 h-auto">
            <TabsTrigger
              value="list"
              className="text-xs sm:text-sm truncate cursor-pointer"
            >
              Transactions
            </TabsTrigger>
            <TabsTrigger
              value="new"
              className="text-xs sm:text-sm truncate cursor-pointer"
            >
              New Payment
            </TabsTrigger>
            <TabsTrigger
              value="detail"
              disabled={!selectedTransaction}
              className={`text-xs sm:text-sm truncate ${selectedTransaction ? "cursor-pointer" : "cursor-not-allowed"}`}
            >
              Details
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="animate-fadeInUp w-full mt-0">
            <TransactionList
              onSelectTransaction={handleSelectTransaction}
              refreshTrigger={refreshTrigger}
            />
          </TabsContent>

          <TabsContent value="new" className="animate-fadeInUp w-full mt-0">
            <PaymentForm onSubmitSuccess={handlePaymentSubmitted} />
          </TabsContent>

          <TabsContent value="detail" className="animate-fadeInUp w-full mt-0">
            {selectedTransaction && (
              <TransactionDetail transactionId={selectedTransaction} />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
