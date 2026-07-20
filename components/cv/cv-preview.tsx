import type { CvRecord } from "@/types/cv";

export function CvPreview({ cv }: { cv: CvRecord }) {
  return (
    <article className="min-h-[720px] rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
      <header className="border-b border-slate-200 pb-5">
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">
          {cv.data.personal.headline}
        </p>
        <h2 className="mt-2 text-3xl font-bold text-slate-950">
          {cv.data.personal.fullName}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {cv.data.personal.email} · {cv.data.personal.phone} · {cv.data.personal.location}
        </p>
      </header>

      <section className="mt-6">
        <h3 className="text-sm font-bold uppercase text-slate-900">Туршлага</h3>
        <div className="mt-3 space-y-4">
          {cv.data.experience.map((item) => (
            <div key={item.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-950">{item.role}</p>
                <p className="text-sm text-slate-500">
                  {item.startDate} - {item.endDate}
                </p>
              </div>
              <p className="text-sm font-medium text-slate-700">{item.company}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-bold uppercase text-slate-900">Боловсрол</h3>
        <div className="mt-3 space-y-3">
          {cv.data.education.map((item) => (
            <div key={item.id}>
              <p className="font-semibold text-slate-950">{item.school}</p>
              <p className="text-sm text-slate-600">
                {item.degree} · {item.startDate} - {item.endDate}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold uppercase text-slate-900">Ур чадвар</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{cv.data.skills.join(", ")}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase text-slate-900">Хэл</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {cv.data.languages.join(", ")}
          </p>
        </div>
      </section>
    </article>
  );
}
