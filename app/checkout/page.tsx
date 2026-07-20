import { CreditCard, ShieldCheck } from "lucide-react";

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <section>
          <p className="text-sm font-semibold uppercase text-emerald-700">Checkout</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">PDF татах эрх авах</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Төлбөр амжилттай баталгаажсаны дараа PDF татах эрх сервер талд үүснэ.
          </p>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <CreditCard className="text-emerald-700" size={22} />
              <h2 className="font-bold text-slate-950">Нэг удаагийн PDF таталт</h2>
            </div>
            <p className="mt-4 text-3xl font-bold text-slate-950">9,900 MNT</p>
            <button className="mt-6 w-full rounded-md bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
              Төлбөр төлөх
            </button>
          </div>
        </section>

        <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-emerald-700" size={22} />
            <h2 className="font-bold text-slate-950">Төлбөрийн хамгаалалт</h2>
          </div>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
            <li>Webhook баталгаажсаны дараа л татах эрх нээгдэнэ.</li>
            <li>Амжилтгүй төлбөр PDF татах эрх үүсгэхгүй.</li>
            <li>Админ амжилтгүй төлбөр, экспортын алдааг харна.</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
