"use client";

import { CashierModal } from "@/components/organisms/CashierModal";
import { Header } from "@/components/organisms/Header";
import { formatCurrencyAmount } from "@/constants/cashier";
import { useWalletState } from "@/hooks/useWalletState";

export default function HomePage() {
  const wallet = useWalletState();

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-background">
      <Header
        activeCurrency={wallet.activeCurrency}
        totalBalance={wallet.totalBalance}
        balances={wallet.balances}
        hideBalances={wallet.hideBalances}
        isBalanceOpen={wallet.isBalanceOpen}
        onToggleBalance={wallet.toggleBalancePopover}
        onCloseBalance={wallet.closeBalancePopover}
        onToggleHide={wallet.toggleHideBalances}
        onSelectCurrency={wallet.selectCurrency}
        onOpenCashier={wallet.openCashier}
      />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 py-8 lg:px-6">
        <section className="rounded-3xl border border-border bg-cashier-panel p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary-background">
                WINBET Cashier Clone
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Balance, Depósito, Retiro e Historial
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Explora la píldora de balance en el encabezado o abre el modal
                de Caja directamente en cualquiera de sus pestañas.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-panel px-4 py-3 text-end">
              <span className="text-xs font-bold text-muted-label">
                Balance actual ({wallet.activeCurrency})
              </span>
              <p className="mt-0.5 text-xl font-extrabold text-white tabular-nums">
                {wallet.hideBalances
                  ? "••••"
                  : `${formatCurrencyAmount(wallet.totalBalance, wallet.activeCurrency)} ${wallet.activeCurrency}`}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => wallet.openCashier("deposit")}
              className="flex flex-col items-start gap-1 rounded-2xl border border-border bg-card-secondary p-4 text-start transition-colors hover:border-primary hover:bg-card-hover cursor-pointer"
            >
              <span className="text-sm font-extrabold text-white">
                Abrir Depósito
              </span>
              <span className="text-xs text-muted-foreground">
                Métodos locales, tarjetas y cripto
              </span>
            </button>

            <button
              type="button"
              onClick={() => wallet.openCashier("withdraw")}
              className="flex flex-col items-start gap-1 rounded-2xl border border-border bg-card-secondary p-4 text-start transition-colors hover:border-primary hover:bg-card-hover cursor-pointer"
            >
              <span className="text-sm font-extrabold text-white">
                Abrir Retiro
              </span>
              <span className="text-xs text-muted-foreground">
                Estado vacío con saldo 0 o formulario activo
              </span>
            </button>

            <button
              type="button"
              onClick={() => wallet.openCashier("history")}
              className="flex flex-col items-start gap-1 rounded-2xl border border-border bg-card-secondary p-4 text-start transition-colors hover:border-primary hover:bg-card-hover cursor-pointer"
            >
              <span className="text-sm font-extrabold text-white">
                Abrir Historial
              </span>
              <span className="text-xs text-muted-foreground">
                Filtros, detalles y soporte en vivo
              </span>
            </button>

            <button
              type="button"
              onClick={wallet.toggleBalancePopover}
              className="flex flex-col items-start gap-1 rounded-2xl border border-border bg-card-secondary p-4 text-start transition-colors hover:border-primary hover:bg-card-hover cursor-pointer"
            >
              <span className="text-sm font-extrabold text-white">
                Abrir Balance
              </span>
              <span className="text-xs text-muted-foreground">
                Cambio de moneda y saldo real / bono
              </span>
            </button>
          </div>
        </section>
      </main>

      <CashierModal
        isOpen={wallet.isCashierOpen}
        activeTab={wallet.activeTab}
        activeCurrency={wallet.activeCurrency}
        availableBalance={wallet.currentBalance.real}
        methodCategory={wallet.methodCategory}
        depositMethods={wallet.filteredDepositMethods}
        withdrawMethods={wallet.filteredWithdrawMethods}
        selectedDepositMethodId={wallet.selectedDepositMethodId}
        selectedWithdrawMethodId={wallet.selectedWithdrawMethodId}
        transactions={wallet.filteredTransactions}
        historyFilter={wallet.historyFilter}
        selectedTransaction={wallet.selectedTransaction}
        onClose={wallet.closeCashier}
        onSelectTab={wallet.setActiveTab}
        onSelectCategory={wallet.setMethodCategory}
        onSelectCurrency={wallet.selectCurrency}
        onSelectDepositMethod={wallet.setSelectedDepositMethodId}
        onSelectWithdrawMethod={wallet.setSelectedWithdrawMethodId}
        onSelectHistoryFilter={wallet.setHistoryFilter}
        onSelectTransaction={wallet.setSelectedTransactionId}
        onSubmitDeposit={wallet.submitDeposit}
        onSubmitWithdraw={wallet.submitWithdraw}
      />
    </div>
  );
}
