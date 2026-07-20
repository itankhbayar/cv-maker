import { Lock, Unlock } from "lucide-react";
import type { CvTemplate } from "@/types/cv";

export function TemplateCard({ template }: { template: CvTemplate }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-emerald-700">
            {template.category}
          </p>
          <h3 className="mt-2 text-lg font-bold text-slate-950">{template.name}</h3>
        </div>
        <span className="grid size-9 place-items-center rounded-md bg-slate-100 text-slate-700">
          {template.isPremium ? <Lock size={17} /> : <Unlock size={17} />}
        </span>
      </div>
      <div className="mt-5 aspect-[4/5] rounded-md border border-slate-200 bg-[linear-gradient(135deg,#f8fafc,#ecfdf5)] p-4">
        <div className="h-3 w-2/3 rounded bg-slate-800" />
        <div className="mt-3 h-2 w-1/2 rounded bg-emerald-600" />
        <div className="mt-8 space-y-2">
          <div className="h-2 rounded bg-slate-300" />
          <div className="h-2 rounded bg-slate-300" />
          <div className="h-2 w-3/4 rounded bg-slate-300" />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{template.description}</p>
    </article>
  );
}
