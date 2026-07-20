import Link from "next/link";
import { ArrowRight, CreditCard, FileText, ShieldCheck } from "lucide-react";
import { CvPreview } from "@/components/cv/cv-preview";
import { sampleCv } from "@/lib/cv/sample-data";

export default function Home() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase text-emerald-700">
              Монгол хэрэглэгчдэд зориулсан CV үйлчилгээ
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
              CV Maker MN
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              CV үүсгэх, загвар сонгох, шууд харах, төлбөр баталгаажсаны дараа PDF татах
              production-ready суурь.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/editor/${sampleCv.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                CV эхлүүлэх <ArrowRight size={16} />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-500"
              >
                Загвар харах
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <FileText className="text-emerald-700" size={18} />
                Live preview
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="text-emerald-700" size={18} />
                Secure payment
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-emerald-700" size={18} />
                Private CV data
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <CvPreview cv={sampleCv} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["01", "CV builder", "Хувийн мэдээлэл, туршлага, боловсрол, ур чадварыг нэг урсгалаар бөглөнө."],
            ["02", "Payment entitlement", "Frontend биш, server webhook төлбөр баталгаажсаны дараа PDF эрх үүсгэнэ."],
            ["03", "Admin visibility", "Амжилтгүй төлбөр, экспортын алдааг launch үеэс харах боломжтой байна."],
          ].map(([number, title, description]) => (
            <article key={number} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-emerald-700">{number}</p>
              <h2 className="mt-3 text-lg font-bold text-slate-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
