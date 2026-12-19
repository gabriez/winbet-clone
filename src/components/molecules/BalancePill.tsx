import { formatCurrencyAmount } from "@/constants/cashier";
import type { CurrencyCode } from "@/types/wallet";

interface BalancePillProps {
  currency: CurrencyCode;
  totalBalance: number;
  hideBalances: boolean;
  isBalanceOpen: boolean;
  onToggleBalance: () => void;
  onOpenDeposit: () => void;
}

export function BalancePill({
  currency,
  totalBalance,
  hideBalances,
  isBalanceOpen,
  onToggleBalance,
  onOpenDeposit,
}: BalancePillProps) {
  const formatted = hideBalances
    ? `•••• ${currency}`
    : `${formatCurrencyAmount(totalBalance, currency)} ${currency}`;

  return (
    <div className="flex min-w-0 items-center rounded-[24px] bg-card-secondary p-1 h-12 gap-2 xl:h-14 border border-border/60">
      <button
        type="button"
        onClick={onToggleBalance}
        aria-haspopup="dialog"
        aria-expanded={isBalanceOpen}
        className="flex min-w-0 cursor-pointer flex-col items-start justify-center rounded-[20px] ps-3 pe-2 transition-colors hover:bg-white/5 h-10 gap-0.5 xl:h-11"
      >
        <span className="flex items-center gap-1 text-white/50">
          <span className="font-bold uppercase text-xs">{currency}</span>
          <svg
            viewBox="0 0 8 5"
            className={`size-2 transition-transform ${isBalanceOpen ? "rotate-180" : ""}`}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 1L4 4L1 1"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="truncate font-bold text-foreground text-sm xl:text-base tabular-nums">
          {formatted}
        </span>
      </button>

      <button
        type="button"
        onClick={onOpenDeposit}
        className="relative cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-[filter,background-color,color,box-shadow,border-color] focus-visible:outline-none hover:brightness-110 shrink-0 rounded-[16px] bg-gradient-primary text-white shadow-[0_0_7.5px_rgba(67,130,243,0.4)] h-10 px-4 text-base xl:h-11 xl:px-5"
      >
        <span className="max-lg:hidden">Depósito</span>
        <svg
          viewBox="0 0 20 20"
          className="size-5 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.333 6.667C3.333 5.286 4.453 4.167 5.833 4.167h8.334c1.38 0 2.5 1.12 2.5 2.5v6.666c0 1.381-1.12 2.5-2.5 2.5H5.833c-1.38 0-2.5-1.119-2.5-2.5V6.667Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12.5 10h4.167M10 7.5v5M7.5 10h5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
