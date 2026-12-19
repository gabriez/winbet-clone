import { PaymentLogo } from "@/components/atoms/PaymentLogo";
import type { PaymentMethod } from "@/types/wallet";

interface PaymentMethodCardProps {
  method: PaymentMethod;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function PaymentMethodCard({
  method,
  isSelected,
  onSelect,
}: PaymentMethodCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(method.id)}
      className={`relative flex min-h-[116px] w-full min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[16px] border p-3 text-start transition-colors ${
        isSelected
          ? "wm-selected"
          : "border-border bg-panel hover:border-border-hover"
      }`}
    >
      <span className="absolute start-3 end-2 top-2 flex items-start gap-2">
        <PaymentLogo methodId={method.id} />
      </span>

      <span className="min-w-0 truncate text-sm font-bold leading-tight text-white">
        {method.name}
      </span>
      {method.category !== "crypto" && (
        <span className="mt-0.5 truncate text-xs font-bold leading-none text-muted-foreground">
          {method.eta}
        </span>
      )}
    </button>
  );
}
