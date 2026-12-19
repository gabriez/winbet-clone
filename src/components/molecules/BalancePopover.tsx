import { CURRENCIES, formatCurrencyAmount } from "@/constants/cashier";
import type { CashierTab, CurrencyCode, WalletBalance } from "@/types/wallet";

interface BalancePopoverProps {
  isOpen: boolean;
  activeCurrency: CurrencyCode;
  balances: Record<CurrencyCode, WalletBalance>;
  hideBalances: boolean;
  onSelectCurrency: (currency: CurrencyCode) => void;
  onToggleHide: () => void;
  onOpenCashier: (tab: CashierTab) => void;
  onClose: () => void;
}

const CURRENCY_ORDER: readonly CurrencyCode[] = ["VES", "USD", "USDT", "BTC"];

export function BalancePopover({
  isOpen,
  activeCurrency,
  balances,
  hideBalances,
  onSelectCurrency,
  onToggleHide,
  onOpenCashier,
  onClose,
}: BalancePopoverProps) {
  if (!isOpen) return null;

  const active = balances[activeCurrency];

  return (
    <>
      <div
        className="fixed inset-0 z-40"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-label="Resumen de balance"
        className="absolute left-1/2 top-[calc(100%+10px)] z-50 w-[min(360px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-border bg-cashier-panel p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-label">
              Billetera
            </p>
            <p className="text-sm font-extrabold text-white">
              Saldo disponible
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleHide}
            className="flex items-center gap-1.5 rounded-xl border border-border bg-card-secondary px-2.5 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-border-hover hover:text-white cursor-pointer"
          >
            <svg
              viewBox="0 0 20 20"
              className="size-3.5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 10s2.75-5 7.5-5 7.5 5 7.5 5-2.75 5-7.5 5-7.5-5-7.5-5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle
                cx="10"
                cy="10"
                r="2.2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span>{hideBalances ? "Mostrar" : "Ocultar"}</span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-border bg-panel p-3">
            <span className="text-[11px] font-bold text-muted-label">
              Saldo real
            </span>
            <p className="mt-1 text-sm font-extrabold text-white tabular-nums">
              {hideBalances
                ? "••••"
                : `${formatCurrencyAmount(active.real, activeCurrency)} ${activeCurrency}`}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-panel p-3">
            <span className="text-[11px] font-bold text-muted-label">
              Saldo de bono
            </span>
            <p className="mt-1 text-sm font-extrabold text-primary-background tabular-nums">
              {hideBalances
                ? "••••"
                : `${formatCurrencyAmount(active.bonus, activeCurrency)} ${activeCurrency}`}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-label">
            Seleccionar moneda
          </p>
          <div className="flex flex-col gap-1">
            {CURRENCY_ORDER.map((code) => {
              const cfg = CURRENCIES[code];
              const bal = balances[code];
              const total = bal.real + bal.bonus;
              const isSelected = code === activeCurrency;

              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectCurrency(code)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-start transition-colors cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary/15 text-white"
                      : "border-border/60 bg-card-secondary text-white/80 hover:border-border hover:bg-card-hover"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-7 items-center justify-center rounded-full bg-white/10 text-xs font-extrabold text-white">
                      {cfg.symbol}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold leading-tight">
                        {cfg.code}
                      </p>
                      <p className="text-[11px] text-muted-foreground leading-tight">
                        {cfg.label}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold tabular-nums">
                    {hideBalances
                      ? "••••"
                      : `${formatCurrencyAmount(total, code)} ${code}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onOpenCashier("deposit")}
            className="flex h-10 items-center justify-center rounded-xl bg-gradient-primary text-sm font-bold text-white shadow-[0_0_10px_rgba(67,130,243,0.35)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            Depósito
          </button>
          <button
            type="button"
            onClick={() => onOpenCashier("withdraw")}
            className="flex h-10 items-center justify-center rounded-xl border border-border bg-card-secondary text-sm font-bold text-white transition-colors hover:border-border-hover hover:bg-card-hover cursor-pointer"
          >
            Retiro
          </button>
        </div>
      </div>
    </>
  );
}
