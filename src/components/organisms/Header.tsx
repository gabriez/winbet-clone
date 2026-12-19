import { BrandLogo } from "@/components/atoms/BrandLogo";
import { BalancePill } from "@/components/molecules/BalancePill";
import { BalancePopover } from "@/components/molecules/BalancePopover";
import type { CashierTab, CurrencyCode, WalletBalance } from "@/types/wallet";

interface HeaderProps {
  activeCurrency: CurrencyCode;
  totalBalance: number;
  balances: Record<CurrencyCode, WalletBalance>;
  hideBalances: boolean;
  isBalanceOpen: boolean;
  onToggleBalance: () => void;
  onCloseBalance: () => void;
  onToggleHide: () => void;
  onSelectCurrency: (currency: CurrencyCode) => void;
  onOpenCashier: (tab: CashierTab) => void;
}

export function Header({
  activeCurrency,
  totalBalance,
  balances,
  hideBalances,
  isBalanceOpen,
  onToggleBalance,
  onCloseBalance,
  onToggleHide,
  onSelectCurrency,
  onOpenCashier,
}: HeaderProps) {
  return (
    <header className="w-full border-b border-border/50 bg-background/95 px-4 lg:px-6">
      <div className="relative mx-auto flex h-[var(--app-header-h)] w-full max-w-[1440px] items-center justify-between gap-3 lg:h-[var(--app-desktop-header-h)]">
        <div className="flex min-w-0 shrink-[10] items-center">
          <a
            className="flex min-w-0 items-center"
            aria-label="Inicio"
            href="#top"
          >
            <BrandLogo />
          </a>
        </div>

        <div className="relative flex min-w-0 flex-auto justify-center lg:absolute lg:left-1/2 lg:top-1/2 lg:flex-none lg:-translate-x-1/2 lg:-translate-y-1/2">
          <BalancePill
            currency={activeCurrency}
            totalBalance={totalBalance}
            hideBalances={hideBalances}
            isBalanceOpen={isBalanceOpen}
            onToggleBalance={onToggleBalance}
            onOpenDeposit={() => onOpenCashier("deposit")}
          />
          <BalancePopover
            isOpen={isBalanceOpen}
            activeCurrency={activeCurrency}
            balances={balances}
            hideBalances={hideBalances}
            onSelectCurrency={onSelectCurrency}
            onToggleHide={onToggleHide}
            onOpenCashier={onOpenCashier}
            onClose={onCloseBalance}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
          <button
            type="button"
            aria-label="Menú de perfil"
            onClick={() => onOpenCashier("history")}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-[linear-gradient(-13.5deg,#050608_14.6%,#1A2028_103.6%)] text-white/80 transition-colors hover:border-border-hover hover:text-white lg:size-12"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="8.5"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Notificaciones"
            onClick={() => onOpenCashier("history")}
            className="relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-[linear-gradient(-13.5deg,#050608_14.6%,#1A2028_103.6%)] text-foreground transition-colors hover:border-border-hover lg:size-12"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 17H9m9-2.5V11a6 6 0 1 0-12 0v3.5L4.5 17h15L18 14.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute -end-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-gradient-primary text-[10px] font-bold text-white">
              1
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
