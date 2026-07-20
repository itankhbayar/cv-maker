import { TemplateCard } from "@/components/cv/template-card";
import { cvTemplates } from "@/lib/cv/templates";

export default function TemplatesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase text-emerald-700">Templates</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">CV загварууд</h1>
        <p className="mt-3 text-slate-600">
          Монгол ажил олгогчдод ойлгомжтой, PDF дээр цэвэр харагдах загварууд.
        </p>
      </div>
      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {cvTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </section>
    </main>
  );
}
