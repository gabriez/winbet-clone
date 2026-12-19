import type {
  CurrencyCode,
  TransactionStatus,
  TransactionType,
} from "@/types/wallet";

interface CurrencyBadgeProps {
  currency: CurrencyCode;
  status?: TransactionStatus;
  type?: TransactionType;
}

const CURRENCY_STYLE: Record<CurrencyCode, { bg: string; text: string }> = {
  VES: { bg: "rgba(135, 60, 221, 0.16)", text: "rgb(180, 126, 241)" },
  USD: { bg: "rgba(35, 196, 105, 0.16)", text: "rgb(35, 196, 105)" },
  USDT: { bg: "rgba(38, 161, 123, 0.18)", text: "rgb(52, 211, 153)" },
  BTC: { bg: "rgba(247, 147, 26, 0.18)", text: "rgb(251, 191, 36)" },
};

export function CurrencyBadge({ currency, status, type }: CurrencyBadgeProps) {
  const palette = CURRENCY_STYLE[currency];

  const statusBg =
    status === "failed"
      ? "bg-destructive"
      : status === "pending"
        ? "bg-warning"
        : "bg-success";

  return (
    <span className="relative shrink-0">
      <span
        className="flex size-10 items-center justify-center rounded-full font-bold text-[11px]"
        aria-hidden="true"
        style={{ backgroundColor: palette.bg, color: palette.text }}
      >
        {currency}
      </span>
      {status && (
        <span
          className={`absolute -end-0.5 -bottom-0.5 flex size-[18px] items-center justify-center rounded-full ring-2 ring-card-secondary text-white ${statusBg}`}
          aria-hidden="true"
        >
          {status === "failed" ? (
            <svg
              viewBox="0 0 12 12"
              className="size-2.5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 3l6 6M9 3l-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : type === "withdraw" ? (
            <svg
              viewBox="0 0 12 12"
              className="size-2.5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 9.5V2.5M6 2.5L3 5.5M6 2.5l3 3"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 12 12"
              className="size-2.5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 2.5v7M6 9.5l-3-3M6 9.5l3-3"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      )}
    </span>
  );
}
