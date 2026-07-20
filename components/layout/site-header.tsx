import Link from "next/link";
import { FileText } from "lucide-react";

const navItems = [
  { href: "/templates", label: "Загварууд" },
  { href: "/dashboard", label: "Миний CV" },
  { href: "/checkout", label: "Төлбөр" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-950">
          <span className="grid size-9 place-items-center rounded-md bg-emerald-600 text-white">
            <FileText size={18} aria-hidden="true" />
          </span>
          CV Maker MN
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/login"
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-slate-500"
        >
          Нэвтрэх
        </Link>
      </div>
    </header>
  );
}
