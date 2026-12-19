import { CurrencyBadge } from "@/components/atoms/CurrencyBadge";
import { StatusPill } from "@/components/atoms/StatusPill";
import { TransactionRow } from "@/components/molecules/TransactionRow";
import { formatCompactAmount } from "@/constants/cashier";
import type { HistoryFilter, TransactionItem } from "@/types/wallet";

interface HistoryTabProps {
  filter: HistoryFilter;
  transactions: readonly TransactionItem[];
  selectedTransaction: TransactionItem | null;
  onSelectFilter: (filter: HistoryFilter) => void;
  onSelectTransaction: (id: string | null) => void;
}

const HISTORY_FILTERS: readonly { id: HistoryFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "deposit", label: "Depósitos" },
  { id: "withdraw", label: "Retiros" },
];

export function HistoryTab({
  filter,
  transactions,
  selectedTransaction,
  onSelectFilter,
  onSelectTransaction,
}: HistoryTabProps) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-5">
      <div className="flex min-h-0 min-w-0 flex-col max-lg:overflow-y-auto max-lg:overscroll-y-contain max-lg:scrollbar-hide">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain scrollbar-hide lg:pe-1">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {HISTORY_FILTERS.map((item) => {
                const isActive = item.id === filter;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectFilter(item.id)}
                    className={`h-9 shrink-0 cursor-pointer rounded-full px-4 text-[13px] font-bold transition-colors ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-card-secondary text-white/60 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2">
              {transactions.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  transaction={tx}
                  isSelected={selectedTransaction?.id === tx.id}
                  onSelect={(id) => onSelectTransaction(id)}
                />
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-panel p-4">
              <p className="text-sm font-extrabold text-white">
                ¿Tienes alguna pregunta?
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Escríbenos y nuestro equipo de soporte te ayudará
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-border bg-card-secondary px-3 py-2.5">
                <div>
                  <p className="text-xs font-extrabold text-white">
                    Soporte en vivo
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Normalmente respondemos en pocos minutos
                  </p>
                </div>
                <span className="size-2.5 rounded-full bg-success" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col rounded-2xl border border-border bg-card-secondary p-4">
        {!selectedTransaction ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center py-8">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-white/5 text-muted-foreground">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 7h10M7 12h10M7 17h6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="mt-3 text-sm font-bold text-muted-foreground">
              Elige una transacción para ver sus detalles.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                <button
                  type="button"
                  onClick={() => onSelectTransaction(null)}
                  className="text-xs font-bold text-muted-foreground hover:text-white cursor-pointer"
                >
                  ← Atrás
                </button>
                <StatusPill status={selectedTransaction.status} />
              </div>

              <div className="flex items-center gap-3">
                <CurrencyBadge
                  currency={selectedTransaction.currency}
                  status={selectedTransaction.status}
                  type={selectedTransaction.type}
                />
                <div>
                  <p className="text-base font-extrabold text-white">
                    {selectedTransaction.type === "deposit"
                      ? "Depósito"
                      : "Retiro"}{" "}
                    · {selectedTransaction.methodName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedTransaction.timestamp}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-panel p-3.5">
                <span className="text-xs font-bold text-muted-label">
                  Monto
                </span>
                <p className="mt-1 text-xl font-extrabold text-white tabular-nums">
                  {formatCompactAmount(
                    selectedTransaction.amount,
                    selectedTransaction.currency,
                  )}{" "}
                  {selectedTransaction.currency}
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  ≈ ${selectedTransaction.usdEquivalent.toFixed(2)} USD
                </p>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-label">Referencia</span>
                  <span className="font-mono font-bold text-white">
                    {selectedTransaction.reference}
                  </span>
                </div>
                {selectedTransaction.note && (
                  <p className="rounded-xl border border-border/60 bg-panel p-3 text-xs leading-relaxed text-white/80">
                    {selectedTransaction.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
