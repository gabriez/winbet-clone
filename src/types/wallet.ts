export type CurrencyCode = "VES" | "USD" | "USDT" | "BTC";

export type CashierTab = "deposit" | "withdraw" | "history";

export type MethodCategory = "all" | "popular" | "cards" | "crypto";

export type TransactionType = "deposit" | "withdraw";

export type TransactionStatus = "completed" | "failed" | "pending";

export type HistoryFilter = "all" | "deposit" | "withdraw";

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  usdRate: number;
  quickAmounts: readonly number[];
  minDeposit: number;
  minWithdraw: number;
  decimals: number;
}

export interface WalletBalance {
  currency: CurrencyCode;
  real: number;
  bonus: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  eta: string;
  category: Exclude<MethodCategory, "all">;
  popular: boolean;
  supportsDeposit: boolean;
  supportsWithdraw: boolean;
  feeLabel: string;
  limitsLabel: string;
  badgeColor: string;
  badgeText: string;
}

export interface TransactionItem {
  id: string;
  type: TransactionType;
  methodName: string;
  currency: CurrencyCode;
  amount: number;
  usdEquivalent: number;
  status: TransactionStatus;
  timestamp: string;
  reference: string;
  note?: string;
}
