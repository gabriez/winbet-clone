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

interface WithdrawTabProps {
  activeCurrency: CurrencyCode;
  availableBalance: number;
  methodCategory: MethodCategory;
  methods: readonly PaymentMethod[];
  selectedMethodId: string;
  onSelectCategory: (category: MethodCategory) => void;
  onSelectCurrency: (currency: CurrencyCode) => void;
  onSelectMethod: (id: string) => void;
  onGoToDeposit: () => void;
  onSubmitWithdraw: (amount: number, destination: string) => void;
}

export function WithdrawTab({
  activeCurrency,
  availableBalance,
  methodCategory,
  methods,
  selectedMethodId,
  onSelectCategory,
  onSelectCurrency,
  onSelectMethod,
  onGoToDeposit,
  onSubmitWithdraw,
}: WithdrawTabProps) {
  const [amountInput, setAmountInput] = useState<string>("");
  const [destination, setDestination] = useState<string>("");

  const hasFunds = availableBalance > 0;
  const selectedMethod =
    methods.find((m) => m.id === selectedMethodId) ?? methods[0];

  const numericAmount = Number.parseFloat(amountInput);
  const canSubmit =
    hasFunds &&
    Number.isFinite(numericAmount) &&
    numericAmount >= CURRENCIES[activeCurrency].minWithdraw &&
    numericAmount <= availableBalance;

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-5">
      <div className="flex min-h-0 min-w-0 flex-col gap-3 max-lg:overflow-y-auto max-lg:overscroll-y-contain max-lg:scrollbar-hide">
        <div className="flex shrink-0 flex-col gap-1 rounded-[14px] border border-border bg-panel px-4 py-2.5">
          <span className="text-xs font-bold leading-none text-muted-label">
            Disponible para retirar
          </span>
          <span className="text-lg font-extrabold leading-none text-white tabular-nums">
            {formatCompactAmount(availableBalance, activeCurrency)}{" "}
            {activeCurrency}
          </span>
        </div>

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

      {!hasFunds ? (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card-secondary p-4">
          <div className="min-w-0">
            <h3 className="m-0 font-extrabold leading-none">
              <span className="block text-primary-background text-[24px] leading-[1.1]">
                Retiro
              </span>
              <span className="mt-0.5 block font-bold text-white text-base leading-[1.15]">
                aún no disponible
              </span>
            </h3>
            <p className="mt-3 font-bold text-muted-foreground text-sm">
              Tu saldo es 0: por ahora no hay nada que retirar.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToDeposit}
            className="flex h-11 min-h-11 min-w-0 w-full items-center justify-center rounded-2xl bg-blue-gradient px-6 text-center text-base font-bold text-white shadow-[var(--shadow-glow)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            <span className="truncate">Depositar</span>
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) onSubmitWithdraw(numericAmount, destination);
          }}
          className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card-secondary p-4"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <p className="text-xs font-bold text-muted-label">
                  Retirar vía
                </p>
                <p className="text-base font-extrabold text-white">
                  {selectedMethod?.name ?? "Transferencia bancaria"}
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white/80">
                {selectedMethod?.eta}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <label htmlFor="withdraw-amount" className="text-muted-label">
                  Monto a retirar
                </label>
                <button
                  type="button"
                  onClick={() => setAmountInput(String(availableBalance))}
                  className="text-primary-background hover:underline cursor-pointer"
                >
                  Máximo
                </button>
              </div>
              <div className="flex items-center rounded-xl border border-border bg-input-bg px-3.5 py-2.5 focus-within:border-primary">
                <input
                  id="withdraw-amount"
                  type="number"
                  step="any"
                  max={availableBalance}
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full bg-transparent text-lg font-extrabold text-white outline-none tabular-nums"
                  placeholder="0.00"
                />
                <span className="ms-2 text-xs font-extrabold text-muted-foreground">
                  {activeCurrency}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="withdraw-dest"
                className="text-xs font-bold text-muted-label"
              >
                Cuenta o dirección de destino
              </label>
              <input
                id="withdraw-dest"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Ej. 0102-XXXX-XXXX o wallet TRC20"
                className="rounded-xl border border-border bg-input-bg px-3.5 py-2.5 text-sm font-medium text-white outline-none placeholder:text-white/40 focus:border-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="flex h-11 min-h-11 w-full items-center justify-center rounded-2xl bg-gradient-primary px-6 text-base font-bold text-white shadow-[var(--shadow-glow)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Solicitar retiro
          </button>
        </form>
      )}
    </div>
  );
}
