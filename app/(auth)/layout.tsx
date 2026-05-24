import Link from "next/link";
import { Boxes, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

const PERKS = [
  { I: ShieldCheck, t: "Verified suppliers", d: "Every seller passes a vetting process before going live." },
  { I: Boxes, t: "One unified catalog", d: "Browse retail and wholesale offers side by side." },
  { I: Sparkles, t: "Modern tools", d: "Order tracking, analytics, and fulfillment in one place." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[var(--color-bg)]">
      <div className="hidden lg:flex bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.18),_transparent_55%)]" aria-hidden />
        <Link href="/" className="relative flex items-center gap-2 text-xl font-bold">
          <ShoppingBag className="size-6" /> Aloop
        </Link>
        <div className="relative space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Shop wholesale &amp; retail in one place.</h2>
          <p className="text-white/85 text-lg max-w-md">A modern marketplace that connects you with trusted suppliers worldwide.</p>
          <ul className="space-y-4 pt-2">
            {PERKS.map(({ I, t, d }) => (
              <li key={t} className="flex gap-3">
                <span className="size-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <I className="size-4" />
                </span>
                <div>
                  <div className="font-semibold">{t}</div>
                  <div className="text-sm text-white/75">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-white/60">© Aloop 2026</p>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
