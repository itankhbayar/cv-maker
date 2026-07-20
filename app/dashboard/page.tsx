import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { sampleCv, sampleOrders } from "@/lib/cv/sample-data";
import { getPdfExportReadiness } from "@/lib/pdf/export-policy";

export default function DashboardPage() {
  const paidOrder = sampleOrders.find((order) => order.cvId === sampleCv.id && order.status === "paid");
  const readiness = getPdfExportReadiness(sampleCv, paidOrder);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-emerald-700">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Миний CV</h1>
        </div>
        <Link
          href={`/editor/${sampleCv.id}`}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          CV засах <ArrowRight size={16} />
        </Link>
      </div>

      <section className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="grid size-11 place-items-center rounded-md bg-emerald-100 text-emerald-700">
              <FileText size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-slate-950">{sampleCv.title}</h2>
              <p className="mt-1 text-sm text-slate-600">
                Загвар: {sampleCv.templateId} · Шинэчилсэн: 2026-07-20
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/editor/${sampleCv.id}`}
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-500"
                >
                  Засах
                </Link>
                <Link
                  href="/checkout"
                  className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  PDF татах
                </Link>
              </div>
            </div>
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-emerald-700" size={22} />
            <h2 className="font-bold text-slate-950">Экспортын бэлэн байдал</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {readiness.ready
              ? "Төлбөр баталгаажсан. PDF татах эрх бэлэн байна."
              : readiness.reasons.join(" ")}
          </p>
        </article>
      </section>
    </main>
  );
}
