import type { TransactionStatus } from "@/types/wallet";

interface StatusPillProps {
  status: TransactionStatus;
}

const STATUS_META: Record<
  TransactionStatus,
  { label: string; className: string }
> = {
  failed: {
    label: "Fallido",
    className: "bg-destructive/15 text-destructive",
  },
  completed: {
    label: "Completado",
    className: "bg-success/15 text-success",
  },
  pending: {
    label: "Pendiente",
    className: "bg-warning/15 text-warning",
  },
};

export function StatusPill({ status }: StatusPillProps) {
  const { label, className } = STATUS_META[status];
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${className}`}
    >
      {label}
    </span>
  );
}
