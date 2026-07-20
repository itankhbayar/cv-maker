import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-64px)] w-full max-w-md place-items-center px-4 py-10">
      <section className="w-full rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase text-emerald-700">Register</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950">Бүртгэл үүсгэх</h1>
        <RegisterForm />
        <p className="mt-4 text-sm text-slate-600">
          Бүртгэлтэй юу?{" "}
          <Link href="/login" className="font-semibold text-emerald-700">
            Нэвтрэх
          </Link>
        </p>
      </section>
    </main>
  );
}
