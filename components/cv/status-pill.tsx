import type { CvSectionStatus } from "@/types/cv";

const statusLabels: Record<CvSectionStatus, string> = {
  empty: "Хоосон",
  draft: "Ноорог",
  complete: "Бэлэн",
};

const statusStyles: Record<CvSectionStatus, string> = {
  empty: "bg-slate-100 text-slate-600",
  draft: "bg-amber-100 text-amber-800",
  complete: "bg-emerald-100 text-emerald-800",
};

export function StatusPill({ status }: { status: CvSectionStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
