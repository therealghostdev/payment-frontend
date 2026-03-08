"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface PaymentFormProps {
  onSubmitSuccess: () => void;
}

const MOCK_ACCOUNTS = [
  { id: "acc_1", name: "Main NGN Account", currency: "NGN", balance: 5000000 },
  { id: "acc_2", name: "USD Reserve", currency: "USD", balance: 50000 },
];

const DESTINATIONS = [
  { code: "GB", currency: "GBP", name: "United Kingdom" },
  { code: "US", currency: "USD", name: "United States" },
  { code: "EU", currency: "EUR", name: "Eurozone" },
  { code: "KE", currency: "KES", name: "Kenya" },
  { code: "ZA", currency: "ZAR", name: "South Africa" },
];

const FX_RATES: Record<string, number> = {
  "NGN-GBP": 0.0019,
  "NGN-USD": 0.0024,
  "NGN-EUR": 0.0022,
  "NGN-KES": 0.3,
  "NGN-ZAR": 0.041,
};

export default function PaymentForm({ onSubmitSuccess }: PaymentFormProps) {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      sourceAccount: "acc_1",
      amount: "",
      recipientName: "",
      recipientEmail: "",
      destinationCountry: "GB",
    },
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [fxQuote, setFxQuote] = useState<any>(null);

  const sourceAccount = watch("sourceAccount");
  const amount = parseFloat(watch("amount")) || 0;
  const destinationCountry = watch("destinationCountry");

  const account = MOCK_ACCOUNTS.find((a) => a.id === sourceAccount);
  const destination = DESTINATIONS.find((d) => d.code === destinationCountry);

  // Calculate FX conversion
  const fxKey = `${account?.currency}-${destination?.currency}`;
  const rate = FX_RATES[fxKey] || 1;
  const convertedAmount = amount * rate;

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": `${Date.now()}-${Math.random()}`,
        },
        body: JSON.stringify({
          sourceAccountId: data.sourceAccount,
          destinationCountry: data.destinationCountry,
          amount: data.amount,
          recipientName: data.recipientName,
          recipientEmail: data.recipientEmail,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create payment");
      }

      const result = await response.json();
      setSuccess(true);
      setFxQuote(result);

      setTimeout(() => {
        onSubmitSuccess();
      }, 2000);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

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

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-border p-6 sm:p-8 text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex justify-center"
          >
            <CheckCircle2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent" />
          </motion.div>
          <h3 className="text-lg sm:text-2xl font-bold text-foreground mb-2">
            Payment Initiated Successfully!
          </h3>
          <p className="text-xs sm:text-base text-muted-foreground mb-6 break-all">
            Transaction reference:{" "}
            <span className="font-mono text-accent">{fxQuote?.reference}</span>
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Redirecting to transactions list...
          </p>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
          Initiate Payment
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Send funds to international suppliers instantly with live FX rates
        </p>
      </motion.div>

      {error && (
        <motion.div variants={itemVariants}>
          <Alert className="border-red-500/50 bg-red-500/10">
            <AlertCircle className="h-4 w-4 text-red-400" />
            <AlertDescription className="text-red-200 ml-2">
              {error}
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      <motion.form
        variants={itemVariants}
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <Card className="border-border p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Source Account */}
          <FieldGroup>
            <FieldLabel>Source Account</FieldLabel>
            <Select
              defaultValue={sourceAccount}
              onValueChange={(value) => {
                register("sourceAccount").onChange({ target: { value } });
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MOCK_ACCOUNTS.map((acc) => (
                  <SelectItem key={acc.id} value={acc.id}>
                    {acc.name} - {acc.currency} {acc.balance.toLocaleString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription>
              Available: {account?.currency} {account?.balance.toLocaleString()}
            </FieldDescription>
            <input {...register("sourceAccount")} type="hidden" />
          </FieldGroup>

          {/* Amount */}
          <FieldGroup>
            <FieldLabel>Amount ({account?.currency})</FieldLabel>
            <Input
              {...register("amount", {
                required: "Amount is required",
                min: { value: 1, message: "Minimum amount is 1" },
                max: {
                  value: account?.balance || 0,
                  message: "Insufficient balance",
                },
              })}
              type="number"
              step="0.01"
              placeholder="0.00"
              className={errors.amount ? "border-red-500" : ""}
            />
            {errors.amount && <FieldError>{errors.amount.message}</FieldError>}
          </FieldGroup>

          {/* Destination */}
          <FieldGroup>
            <FieldLabel>Destination Country</FieldLabel>
            <Select
              defaultValue={destinationCountry}
              onValueChange={(value) => {
                register("destinationCountry").onChange({ target: { value } });
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DESTINATIONS.map((dest) => (
                  <SelectItem key={dest.code} value={dest.code}>
                    {dest.name} - {dest.currency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input {...register("destinationCountry")} type="hidden" />
          </FieldGroup>

          {/* FX Quote */}
          {amount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 sm:p-4 rounded-lg bg-secondary/50 border border-border"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                  FX Rate
                </span>
                <span className="font-mono text-accent text-xs sm:text-sm">
                  {rate.toFixed(6)}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <div className="flex-1 w-full">
                  <div className="text-xl sm:text-2xl font-bold text-foreground">
                    {account?.currency} {amount.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">Source</div>
                </div>
                <motion.div
                  animate={{ x: [0, 4, 0], y: ["0", "-2", "0"] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="sm:scale-100 scale-75"
                >
                  <ArrowRight className="w-5 h-5 text-accent" />
                </motion.div>
                <div className="flex-1 w-full sm:text-right text-center">
                  <div className="text-xl sm:text-2xl font-bold text-accent">
                    {destination?.currency} {convertedAmount.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Recipient receives
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </Card>

        <Card className="border-border p-4 sm:p-6 space-y-4">
          <h3 className="font-semibold text-foreground text-sm sm:text-base">
            Recipient Details
          </h3>

          <FieldGroup>
            <FieldLabel>Recipient Name</FieldLabel>
            <Input
              {...register("recipientName", { required: "Name is required" })}
              placeholder="e.g., Acme Corporation"
              className={errors.recipientName ? "border-red-500" : ""}
            />
            {errors.recipientName && (
              <FieldError>{errors.recipientName.message}</FieldError>
            )}
          </FieldGroup>

          <FieldGroup>
            <FieldLabel>Recipient Email</FieldLabel>
            <Input
              {...register("recipientEmail", { required: "Email is required" })}
              type="email"
              placeholder="contact@recipient.com"
              className={errors.recipientEmail ? "border-red-500" : ""}
            />
            {errors.recipientEmail && (
              <FieldError>{errors.recipientEmail.message}</FieldError>
            )}
          </FieldGroup>
        </Card>

        <motion.div variants={itemVariants}>
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-10 sm:h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-sm sm:text-base"
          >
            {loading ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Processing...
              </>
            ) : (
              "Confirm Payment"
            )}
          </Button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
}
