"use client";

import { useState } from "react";
import { MethodFilterBar } from "@/components/molecules/MethodFilterBar";
import { PaymentMethodGrid } from "@/components/molecules/PaymentMethodGrid";
import { CURRENCIES, formatCompactAmount } from "@/constants/cashier";
import type {
  CurrencyCode,
  MethodCategory,
  PaymentMethod,
} from "@/types/wallet";

interface DepositTabProps {
  activeCurrency: CurrencyCode;
  methodCategory: MethodCategory;
  methods: readonly PaymentMethod[];
  selectedMethodId: string;
  onSelectCategory: (category: MethodCategory) => void;
  onSelectCurrency: (currency: CurrencyCode) => void;
  onSelectMethod: (id: string) => void;
  onSubmitDeposit: (amount: number, withBonus: boolean) => void;
}

export function DepositTab({
  activeCurrency,
  methodCategory,
  methods,
  selectedMethodId,
  onSelectCategory,
  onSelectCurrency,
  onSelectMethod,
  onSubmitDeposit,
}: DepositTabProps) {
  const currencyConfig = CURRENCIES[activeCurrency];
  const [amountInput, setAmountInput] = useState<string>(
    String(currencyConfig.quickAmounts[1]),
  );
  const [withBonus, setWithBonus] = useState(true);

  const selectedMethod =
    methods.find((m) => m.id === selectedMethodId) ?? methods[0];

  const numericAmount = Number.parseFloat(amountInput);
  const isValidAmount =
    Number.isFinite(numericAmount) &&
    numericAmount >= currencyConfig.minDeposit;
  const usdEstimate = isValidAmount
    ? (numericAmount * currencyConfig.usdRate).toFixed(2)
    : "0.00";

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-5">
      <div className="flex min-h-0 min-w-0 flex-col gap-3 max-lg:overflow-y-auto max-lg:overscroll-y-contain max-lg:scrollbar-hide">
        <MethodFilterBar
          activeCategory={methodCategory}
          onSelectCategory={onSelectCategory}
          activeCurrency={activeCurrency}
          onSelectCurrency={onSelectCurrency}
        />

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain scrollbar-hide lg:pe-1">
          <PaymentMethodGrid
            methods={methods}
            methodCategory={methodCategory}
            selectedMethodId={selectedMethod?.id ?? ""}
            onSelectMethod={onSelectMethod}
          />
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isValidAmount) onSubmitDeposit(numericAmount, withBonus);
        }}
        className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card-secondary p-4"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <div>
              <p className="text-xs font-bold text-muted-label">
                Método seleccionado
              </p>
              <p className="text-base font-extrabold text-white">
                {selectedMethod?.name ?? "Pago Móvil"}
              </p>
            </div>
            <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary-background">
              {selectedMethod?.eta ?? "Instantáneo"}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <label htmlFor="deposit-amount" className="text-muted-label">
                Monto a depositar ({activeCurrency})
              </label>
              <span className="text-muted-foreground">
                ≈ ${usdEstimate} USD
              </span>
            </div>
            <div className="flex items-center rounded-xl border border-border bg-input-bg px-3.5 py-2.5 focus-within:border-primary focus-within:bg-input-active-bg">
              <input
                id="deposit-amount"
                type="number"
                step="any"
                min={currencyConfig.minDeposit}
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full bg-transparent text-lg font-extrabold text-white outline-none tabular-nums"
                placeholder="0.00"
              />
              <span className="ms-2 text-xs font-extrabold text-muted-foreground">
                {activeCurrency}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {currencyConfig.quickAmounts.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmountInput(String(preset))}
                  className={`rounded-xl border py-1.5 text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                    Number(amountInput) === preset
                      ? "border-primary bg-primary/15 text-white"
                      : "border-border bg-panel text-white/75 hover:border-border-hover hover:text-white"
                  }`}
                >
                  {formatCompactAmount(preset, activeCurrency)}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-panel p-3">
            <div>
              <p className="text-xs font-extrabold text-white">
                Bono de depósito +20%
              </p>
              <p className="text-[11px] text-muted-foreground">
                Acreditación automática en saldo de bono
              </p>
            </div>
            <input
              type="checkbox"
              checked={withBonus}
              onChange={(e) => setWithBonus(e.target.checked)}
              className="size-4 accent-primary cursor-pointer"
            />
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Límites</span>
            <span className="font-semibold text-white/80">
              {selectedMethod?.limitsLabel}
            </span>
          </div>
          <button
            type="submit"
            disabled={!isValidAmount}
            className="flex h-11 min-h-11 w-full items-center justify-center rounded-2xl bg-gradient-primary px-6 text-base font-bold text-white shadow-[var(--shadow-glow)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Depositar
          </button>
        </div>
      </form>
    </div>
  );
}
