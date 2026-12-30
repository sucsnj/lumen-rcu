import type { PeriodStatus } from "@/types/domain";

const STATUS_LABELS: Record<PeriodStatus, string> = {
  remissao: "Em remissão",
  crise: "Em crise",
  observacao: "Em observação",
};

const STATUS_STYLES: Record<PeriodStatus, string> = {
  remissao: "bg-primary/15 text-primary",
  crise: "bg-accent-soft text-accent",
  observacao: "bg-surface-muted text-muted",
};

export function statusLabel(status: PeriodStatus): string {
  return STATUS_LABELS[status];
}

export function StatusBadge({ status }: { status: PeriodStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
