import { DepositTab } from "@/components/organisms/DepositTab";
import { HistoryTab } from "@/components/organisms/HistoryTab";
import { WithdrawTab } from "@/components/organisms/WithdrawTab";
import type {
  CashierTab,
  CurrencyCode,
  HistoryFilter,
  MethodCategory,
  PaymentMethod,
  TransactionItem,
} from "@/types/wallet";

interface CashierModalProps {
  isOpen: boolean;
  activeTab: CashierTab;
  activeCurrency: CurrencyCode;
  availableBalance: number;
  methodCategory: MethodCategory;
  depositMethods: readonly PaymentMethod[];
  withdrawMethods: readonly PaymentMethod[];
  selectedDepositMethodId: string;
  selectedWithdrawMethodId: string;
  transactions: readonly TransactionItem[];
  historyFilter: HistoryFilter;
  selectedTransaction: TransactionItem | null;
  onClose: () => void;
  onSelectTab: (tab: CashierTab) => void;
  onSelectCategory: (category: MethodCategory) => void;
  onSelectCurrency: (currency: CurrencyCode) => void;
  onSelectDepositMethod: (id: string) => void;
  onSelectWithdrawMethod: (id: string) => void;
  onSelectHistoryFilter: (filter: HistoryFilter) => void;
  onSelectTransaction: (id: string | null) => void;
  onSubmitDeposit: (amount: number, withBonus: boolean) => void;
  onSubmitWithdraw: (amount: number, destination: string) => void;
}

const TABS: readonly { id: CashierTab; label: string }[] = [
  { id: "deposit", label: "Depósito" },
  { id: "withdraw", label: "Retiro" },
  { id: "history", label: "Historial" },
];

export function CashierModal({
  isOpen,
  activeTab,
  activeCurrency,
  availableBalance,
  methodCategory,
  depositMethods,
  withdrawMethods,
  selectedDepositMethodId,
  selectedWithdrawMethodId,
  transactions,
  historyFilter,
  selectedTransaction,
  onClose,
  onSelectTab,
  onSelectCategory,
  onSelectCurrency,
  onSelectDepositMethod,
  onSelectWithdrawMethod,
  onSelectHistoryFilter,
  onSelectTransaction,
  onSubmitDeposit,
  onSubmitWithdraw,
}: CashierModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <button
        type="button"
        aria-label="Cerrar modal"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Caja"
        className="bg-cashier-panel relative z-10 flex h-[min(780px,calc(100dvh-2rem))] w-full max-w-[920px] flex-col overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_rgba(0,0,0,0.75)] xl:h-[min(780px,calc(100dvh-3rem))]"
      >
        <div className="flex h-full min-h-0 w-full min-w-0 flex-col overflow-hidden">
          <header className="flex shrink-0 items-center justify-between gap-3 px-4 pt-4">
            <h2 className="text-lg font-extrabold leading-none text-white">
              Caja
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-primary text-white transition-colors hover:brightness-110"
            >
              <svg
                viewBox="0 0 14 14"
                className="size-3.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2l10 10M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <div className="shrink-0 px-4 pt-3">
            <div
              role="tablist"
              className="flex w-full items-stretch gap-1 border-b border-border"
            >
              {TABS.map((tab) => {
                const isSelected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectTab(tab.id)}
                    className={`relative min-w-0 flex-1 cursor-pointer px-2 pb-2.5 pt-1 text-center text-[15px] font-extrabold leading-none transition-colors sm:text-base ${
                      isSelected
                        ? "text-white"
                        : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    <span className="truncate">{tab.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-px left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full transition-opacity sm:w-20 ${
                        isSelected
                          ? "bg-primary opacity-100 shadow-[0_0_10px_var(--primary)]"
                          : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col px-4 pb-4 pt-3">
            {activeTab === "deposit" && (
              <DepositTab
                activeCurrency={activeCurrency}
                methodCategory={methodCategory}
                methods={depositMethods}
                selectedMethodId={selectedDepositMethodId}
                onSelectCategory={onSelectCategory}
                onSelectCurrency={onSelectCurrency}
                onSelectMethod={onSelectDepositMethod}
                onSubmitDeposit={onSubmitDeposit}
              />
            )}

            {activeTab === "withdraw" && (
              <WithdrawTab
                activeCurrency={activeCurrency}
                availableBalance={availableBalance}
                methodCategory={methodCategory}
                methods={withdrawMethods}
                selectedMethodId={selectedWithdrawMethodId}
                onSelectCategory={onSelectCategory}
                onSelectCurrency={onSelectCurrency}
                onSelectMethod={onSelectWithdrawMethod}
                onGoToDeposit={() => onSelectTab("deposit")}
                onSubmitWithdraw={onSubmitWithdraw}
              />
            )}

            {activeTab === "history" && (
              <HistoryTab
                filter={historyFilter}
                transactions={transactions}
                selectedTransaction={selectedTransaction}
                onSelectFilter={onSelectHistoryFilter}
                onSelectTransaction={onSelectTransaction}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
