import { CURRENCIES } from "@/constants/cashier";
import type { CurrencyCode, MethodCategory } from "@/types/wallet";

interface MethodFilterBarProps {
  activeCategory: MethodCategory;
  onSelectCategory: (category: MethodCategory) => void;
  activeCurrency: CurrencyCode;
  onSelectCurrency: (currency: CurrencyCode) => void;
}

const CATEGORIES: readonly { id: MethodCategory; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "popular", label: "Métodos populares" },
  { id: "cards", label: "Tarjetas" },
  { id: "crypto", label: "Cripto" },
];

const CURRENCY_CODES: readonly CurrencyCode[] = ["VES", "USD", "USDT", "BTC"];

export function MethodFilterBar({
  activeCategory,
  onSelectCategory,
  activeCurrency,
  onSelectCurrency,
}: MethodFilterBarProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`h-8 shrink-0 cursor-pointer rounded-full px-3.5 text-xs font-bold transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "bg-card-secondary text-white/60 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="flex min-w-0 shrink-0">
        <label className="relative flex h-8 items-center gap-1.5 rounded-full border border-border bg-card-secondary px-3 text-xs font-bold text-white cursor-pointer hover:border-border-hover">
          <span className="text-muted-foreground">
            {CURRENCIES[activeCurrency].symbol}
          </span>
          <select
            aria-label="Moneda"
            value={activeCurrency}
            onChange={(e) => onSelectCurrency(e.target.value as CurrencyCode)}
            className="appearance-none bg-transparent pr-3 font-bold text-white outline-none cursor-pointer"
          >
            {CURRENCY_CODES.map((code) => (
              <option key={code} value={code} className="bg-panel text-white">
                {code}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 8 5"
            className="pointer-events-none absolute right-2.5 size-2 text-white/60"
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
        </label>
      </div>
    </div>
  );
}
