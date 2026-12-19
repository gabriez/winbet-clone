import { CurrencyBadge } from "@/components/atoms/CurrencyBadge";
import { StatusPill } from "@/components/atoms/StatusPill";
import { formatCompactAmount } from "@/constants/cashier";
import type { TransactionItem } from "@/types/wallet";

interface TransactionRowProps {
  transaction: TransactionItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function TransactionRow({
  transaction,
  isSelected,
  onSelect,
}: TransactionRowProps) {
  const typeLabel = transaction.type === "deposit" ? "Depósito" : "Retiro";
  const amountColor =
    transaction.status === "failed"
      ? "text-destructive"
      : transaction.status === "completed"
        ? "text-success"
        : "text-white";

  return (
    <button
      type="button"
      onClick={() => onSelect(transaction.id)}
      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-start transition-colors cursor-pointer ${
        isSelected
          ? "border-primary bg-card-hover"
          : "border-border/60 bg-card-secondary hover:border-border hover:bg-card-hover"
      }`}
    >
      <CurrencyBadge
        currency={transaction.currency}
        status={transaction.status}
        type={transaction.type}
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">
          <span className="text-foreground">{typeLabel}</span>
          <span className="text-muted-foreground">
            {" "}
            · {transaction.methodName}
          </span>
        </p>
        <p className="truncate text-xs font-medium text-muted-foreground">
          {transaction.timestamp}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-0.5">
        <StatusPill status={transaction.status} />
        <span
          className={`whitespace-nowrap text-sm font-bold tabular-nums ${amountColor}`}
        >
          {formatCompactAmount(transaction.amount, transaction.currency)}{" "}
          {transaction.currency}
        </span>
        <span className="whitespace-nowrap text-[11px] font-medium text-muted-foreground tabular-nums">
          ≈ ${transaction.usdEquivalent.toFixed(2)}
        </span>
      </div>
    </button>
  );
}
