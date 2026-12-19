import { PaymentMethodCard } from "@/components/molecules/PaymentMethodCard";
import type { MethodCategory, PaymentMethod } from "@/types/wallet";

interface PaymentMethodGridProps {
  methods: readonly PaymentMethod[];
  methodCategory: MethodCategory;
  selectedMethodId: string;
  onSelectMethod: (id: string) => void;
}

export function PaymentMethodGrid({
  methods,
  methodCategory,
  selectedMethodId,
  onSelectMethod,
}: PaymentMethodGridProps) {
  if (methodCategory !== "all") {
    return (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {methods.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            isSelected={selectedMethodId === method.id}
            onSelect={onSelectMethod}
          />
        ))}
      </div>
    );
  }

  const popularMethods = methods.filter(
    (m) => m.popular || m.category !== "crypto",
  );
  const cryptoMethods = methods.filter(
    (m) => m.category === "crypto" && !m.popular,
  );

  return (
    <div className="flex flex-col gap-4">
      {popularMethods.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold leading-none text-muted-label xl:text-sm">
            Métodos populares
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {popularMethods.map((method) => (
              <PaymentMethodCard
                key={method.id}
                method={method}
                isSelected={selectedMethodId === method.id}
                onSelect={onSelectMethod}
              />
            ))}
          </div>
        </div>
      )}

      {cryptoMethods.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold leading-none text-muted-label xl:text-sm">
            Cripto
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {cryptoMethods.map((method) => (
              <PaymentMethodCard
                key={method.id}
                method={method}
                isSelected={selectedMethodId === method.id}
                onSelect={onSelectMethod}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
