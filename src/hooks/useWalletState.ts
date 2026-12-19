"use client";

import { useCallback, useMemo, useState } from "react";
import {
  CURRENCIES,
  INITIAL_BALANCES,
  INITIAL_TRANSACTIONS,
  PAYMENT_METHODS,
} from "@/constants/cashier";
import type {
  CashierTab,
  CurrencyCode,
  HistoryFilter,
  MethodCategory,
  TransactionItem,
  WalletBalance,
} from "@/types/wallet";

export function useWalletState() {
  const [balances, setBalances] =
    useState<Record<CurrencyCode, WalletBalance>>(INITIAL_BALANCES);
  const [activeCurrency, setActiveCurrency] = useState<CurrencyCode>("VES");
  const [hideBalances, setHideBalances] = useState(false);

  const [isBalanceOpen, setIsBalanceOpen] = useState(false);
  const [isCashierOpen, setIsCashierOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<CashierTab>("withdraw");

  const [methodCategory, setMethodCategory] = useState<MethodCategory>("all");
  const [selectedDepositMethodId, setSelectedDepositMethodId] =
    useState<string>("pago-movil");
  const [selectedWithdrawMethodId, setSelectedWithdrawMethodId] =
    useState<string>("bank-transfer");

  const [transactions, setTransactions] =
    useState<readonly TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>("all");
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const currentBalance = balances[activeCurrency];
  const totalBalance = currentBalance.real + currentBalance.bonus;

  const openCashier = useCallback((tab: CashierTab) => {
    setActiveTab(tab);
    setIsBalanceOpen(false);
    setIsCashierOpen(true);
  }, []);

  const closeCashier = useCallback(() => {
    setIsCashierOpen(false);
  }, []);

  const toggleBalancePopover = useCallback(() => {
    setIsBalanceOpen((prev) => !prev);
  }, []);

  const closeBalancePopover = useCallback(() => {
    setIsBalanceOpen(false);
  }, []);

  const toggleHideBalances = useCallback(() => {
    setHideBalances((prev) => !prev);
  }, []);

  const selectCurrency = useCallback((currency: CurrencyCode) => {
    setActiveCurrency(currency);
  }, []);

  const filteredDepositMethods = useMemo(() => {
    return PAYMENT_METHODS.filter((method) => {
      if (!method.supportsDeposit) return false;
      if (methodCategory === "all") return true;
      if (methodCategory === "popular") return method.popular;
      return method.category === methodCategory;
    });
  }, [methodCategory]);

  const filteredWithdrawMethods = useMemo(() => {
    return PAYMENT_METHODS.filter((method) => {
      if (!method.supportsWithdraw) return false;
      if (methodCategory === "all") return true;
      if (methodCategory === "popular") return method.popular;
      return method.category === methodCategory;
    });
  }, [methodCategory]);

  const filteredTransactions = useMemo(() => {
    if (historyFilter === "all") return transactions;
    return transactions.filter((tx) => tx.type === historyFilter);
  }, [transactions, historyFilter]);

  const selectedTransaction = useMemo(() => {
    if (!selectedTransactionId) return null;
    return transactions.find((tx) => tx.id === selectedTransactionId) ?? null;
  }, [transactions, selectedTransactionId]);

  const submitDeposit = useCallback(
    (amount: number, withBonus: boolean) => {
      if (!Number.isFinite(amount) || amount <= 0) return;

      const method =
        PAYMENT_METHODS.find((m) => m.id === selectedDepositMethodId) ??
        PAYMENT_METHODS[0];
      const bonusAmount = withBonus ? Number((amount * 0.2).toFixed(2)) : 0;
      const usdEquivalent = Number(
        (amount * CURRENCIES[activeCurrency].usdRate).toFixed(2),
      );

      setBalances((prev) => ({
        ...prev,
        [activeCurrency]: {
          ...prev[activeCurrency],
          real: Number((prev[activeCurrency].real + amount).toFixed(5)),
          bonus: Number((prev[activeCurrency].bonus + bonusAmount).toFixed(5)),
        },
      }));

      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        type: "deposit",
        methodName: method.name,
        currency: activeCurrency,
        amount,
        usdEquivalent,
        status: "completed",
        timestamp: "Hoy · Ahora",
        reference: `WB-${Math.floor(10000000 + Math.random() * 89999999)}`,
        note: withBonus
          ? `Depósito acreditado + bono del 20% (${bonusAmount} ${activeCurrency}).`
          : "Depósito acreditado instantáneamente en tu saldo real.",
      };

      setTransactions((prev) => [newTx, ...prev]);
      setSelectedTransactionId(newTx.id);
      setActiveTab("history");
    },
    [activeCurrency, selectedDepositMethodId],
  );

  const submitWithdraw = useCallback(
    (amount: number, destination: string) => {
      if (
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > currentBalance.real
      ) {
        return;
      }

      const method =
        PAYMENT_METHODS.find((m) => m.id === selectedWithdrawMethodId) ??
        PAYMENT_METHODS[1];
      const usdEquivalent = Number(
        (amount * CURRENCIES[activeCurrency].usdRate).toFixed(2),
      );

      setBalances((prev) => ({
        ...prev,
        [activeCurrency]: {
          ...prev[activeCurrency],
          real: Number((prev[activeCurrency].real - amount).toFixed(5)),
        },
      }));

      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        type: "withdraw",
        methodName: method.name,
        currency: activeCurrency,
        amount,
        usdEquivalent,
        status: "pending",
        timestamp: "Hoy · Ahora",
        reference: `WB-${Math.floor(10000000 + Math.random() * 89999999)}`,
        note: destination
          ? `Solicitud de retiro enviada a ${destination}.`
          : "Solicitud de retiro en revisión.",
      };

      setTransactions((prev) => [newTx, ...prev]);
      setSelectedTransactionId(newTx.id);
      setActiveTab("history");
    },
    [activeCurrency, currentBalance.real, selectedWithdrawMethodId],
  );

  return {
    balances,
    activeCurrency,
    currentBalance,
    totalBalance,
    hideBalances,
    isBalanceOpen,
    isCashierOpen,
    activeTab,
    methodCategory,
    selectedDepositMethodId,
    selectedWithdrawMethodId,
    filteredDepositMethods,
    filteredWithdrawMethods,
    filteredTransactions,
    historyFilter,
    selectedTransaction,
    setActiveTab,
    setMethodCategory,
    setSelectedDepositMethodId,
    setSelectedWithdrawMethodId,
    setHistoryFilter,
    setSelectedTransactionId,
    openCashier,
    closeCashier,
    toggleBalancePopover,
    closeBalancePopover,
    toggleHideBalances,
    selectCurrency,
    submitDeposit,
    submitWithdraw,
  };
}
