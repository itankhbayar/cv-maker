import Link from "next/link";
import { Download, Save } from "lucide-react";
import { CvPreview } from "@/components/cv/cv-preview";
import { StatusPill } from "@/components/cv/status-pill";
import { sampleCv } from "@/lib/cv/sample-data";

const sectionLabels = {
  personal: "Хувийн мэдээлэл",
  experience: "Ажлын туршлага",
  education: "Боловсрол",
  skills: "Ур чадвар",
  languages: "Хэл",
  certifications: "Сертификат",
  projects: "Төсөл",
  references: "Тодорхойлолт",
};

export default async function EditorPage({
  params,
}: {
  params: Promise<{ cvId: string }>;
}) {
  const { cvId } = await params;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-emerald-700">Editor</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">{sampleCv.title}</h1>
          <p className="mt-1 text-sm text-slate-600">CV ID: {cvId}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-500">
            <Save size={16} /> Хадгалах
          </button>
          <Link
            href="/checkout"
            className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Download size={16} /> PDF татах
          </Link>
        </div>
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-[380px_1fr]">
        <aside className="space-y-4">
          {Object.entries(sampleCv.sectionStatus).map(([section, status]) => (
            <div key={section} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold text-slate-950">
                  {sectionLabels[section as keyof typeof sectionLabels]}
                </h2>
                <StatusPill status={status} />
              </div>
            </div>
          ))}
        </aside>
        <CvPreview cv={sampleCv} />
      </section>
    </main>
  );
}
