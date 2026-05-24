"use client";
import Link from "next/link";
import {
  ArrowRight, BarChart3, Boxes, CheckCircle2, ChevronRight, Globe2,
  Heart, ShieldCheck, ShoppingBag, Sparkles, Star, TrendingUp, Truck, Wallet, Zap,
} from "lucide-react";
import { Button } from "../../src/shared/components/Button";
import { ProductCard } from "../../src/modules/catalog/components/ProductCard";
import { useProducts, useCategories } from "../../src/modules/catalog/hooks/useCatalog";
import { Skeleton } from "../../src/shared/components/Skeleton";

const CATEGORY_EMOJI: Record<string, string> = {
  electronics: "💻", apparel: "👕", home: "🏠", garden: "🌿", beauty: "💄",
  sports: "⚽", toys: "🧸", grocery: "🛒", automotive: "🚗", health: "💊",
};
const emojiFor = (slug: string) => CATEGORY_EMOJI[slug?.toLowerCase()] ?? "🛍️";

export default function HomePage() {
  const products = useProducts({ size: 8, status: "ACTIVE" });
  const cats = useCategories();
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.22),_transparent_55%)]" aria-hidden />
        <div className="absolute -bottom-32 -left-20 size-96 rounded-full bg-fuchsia-500/30 blur-3xl" aria-hidden />
        <div className="absolute -top-24 right-1/3 size-72 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden />

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-10 items-center text-white">
          <div className="lg:col-span-7 space-y-7 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur ring-1 ring-white/20 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="size-3.5" /> Wholesale &amp; retail in one place
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">
              Source smarter.<br/>
              <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">Sell better.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-xl leading-relaxed">
              A modern B2B + B2C marketplace where verified wholesalers meet millions of buyers — built for speed, trust, and growth.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/products"><Button size="lg" variant="secondary" className="bg-white text-indigo-700 hover:bg-white/95 shadow-lg">Start shopping <ArrowRight className="size-4" /></Button></Link>
              <Link href="/register"><Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">Become a supplier</Button></Link>
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-white/75">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> No subscription fees</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-300" /> Pay-as-you-grow</span>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 relative">
            <div className="relative w-full grid grid-cols-2 gap-3 animate-fade-in">
              {[
                { I: Truck, t: "Fast shipping", d: "Multi-warehouse fulfillment", off: "mt-0" },
                { I: Boxes, t: "Wide selection", d: "Thousands of SKUs", off: "mt-8" },
                { I: ShieldCheck, t: "Verified suppliers", d: "Every seller reviewed", off: "-mt-4" },
                { I: TrendingUp, t: "Built for growth", d: "B2B &amp; B2C tools", off: "mt-4" },
              ].map(({ I, t, d, off }) => (
                <div key={t} className={`rounded-2xl bg-white/10 backdrop-blur p-5 ring-1 ring-white/20 ${off}`}>
                  <span className="inline-flex size-10 rounded-xl bg-white/15 items-center justify-center mb-3">
                    <I className="size-5" />
                  </span>
                  <div className="font-semibold">{t}</div>
                  <div className="text-sm text-white/70 mt-0.5" dangerouslySetInnerHTML={{ __html: d }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="relative border-t border-white/10 bg-black/10 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center md:justify-between gap-4 text-white/70 text-xs font-medium uppercase tracking-wider">
            <span className="inline-flex items-center gap-2"><Globe2 className="size-3.5" /> Global reach</span>
            <span className="inline-flex items-center gap-2"><Wallet className="size-3.5" /> Secure payments</span>
            <span className="inline-flex items-center gap-2"><Zap className="size-3.5" /> Real-time tracking</span>
            <span className="inline-flex items-center gap-2"><BarChart3 className="size-3.5" /> Live analytics</span>
            <span className="inline-flex items-center gap-2"><Heart className="size-3.5" /> Customer-first support</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-7">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Shop by category</h2>
            <p className="text-[var(--color-fg-muted)] mt-1.5">Curated collections across every department.</p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
            View all <ChevronRight className="size-4" />
          </Link>
        </div>
        {cats.isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-32" />)}
          </div>
        ) : cats.data && cats.data.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {cats.data.slice(0, 12).map((c) => (
              <Link key={c.id} href={`/products?categoryId=${c.id}`}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 text-center hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-lift)] transition">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{emojiFor(c.slug)}</div>
                <div className="font-medium text-sm">{c.name}</div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--color-fg-muted)] py-6">No categories yet.</p>
        )}
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-7">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured products</h2>
            <p className="text-[var(--color-fg-muted)] mt-1.5">Latest additions from our verified suppliers.</p>
          </div>
          <Link href="/products" className="text-sm font-medium text-[var(--color-primary)] hover:underline inline-flex items-center gap-1">
            View all <ChevronRight className="size-4" />
          </Link>
        </div>
        {products.isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-72" />)}
          </div>
        ) : products.data && products.data.content.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.data.content.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <Card>
            <p className="text-sm text-[var(--color-fg-muted)] text-center py-12">No published products yet — check back soon.</p>
          </Card>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[var(--color-bg-muted)] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mb-2">How it works</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">From browse to delivery in 3 simple steps.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Browse the catalog", d: "Filter by category, search by name, compare offers across verified suppliers.", icon: Boxes },
              { n: "02", t: "Order securely", d: "Add to cart, check out with a saved address, and pay using your preferred method.", icon: ShoppingBag },
              { n: "03", t: "Track every step", d: "Live order tracking, automatic notifications, and easy returns when you need them.", icon: Truck },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-7 relative">
                <div className="text-[var(--color-primary)] text-sm font-bold mb-3">{s.n}</div>
                <span className="inline-flex size-12 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] items-center justify-center mb-4">
                  <s.icon className="size-6" />
                </span>
                <h3 className="text-xl font-semibold mb-2">{s.t}</h3>
                <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO-AUDIENCE CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-6">
        <div className="rounded-3xl p-10 border border-[var(--color-border)] bg-[var(--color-card)] relative overflow-hidden">
          <div className="absolute -top-12 -right-12 size-56 rounded-full bg-[var(--color-primary)]/10 blur-2xl" aria-hidden />
          <div className="relative">
            <span className="inline-flex size-12 rounded-xl bg-[var(--color-primary)] text-white items-center justify-center mb-5">
              <ShoppingBag className="size-6" />
            </span>
            <h3 className="text-2xl font-bold mb-3 text-[var(--color-fg)]">Shopping for yourself?</h3>
            <p className="text-[var(--color-fg-muted)] mb-6">Discover thousands of vetted products from suppliers around the world. Fast shipping, easy returns, secure payment.</p>
            <Link href="/products"><Button>Browse the catalog <ArrowRight className="size-4" /></Button></Link>
          </div>
        </div>
        <div className="rounded-3xl p-10 border border-[var(--color-border)] bg-[var(--color-card)] relative overflow-hidden">
          <div className="absolute -top-12 -right-12 size-56 rounded-full bg-[var(--color-accent)]/15 blur-2xl" aria-hidden />
          <div className="relative">
            <span className="inline-flex size-12 rounded-xl bg-[var(--color-accent)] text-white items-center justify-center mb-5">
              <Boxes className="size-6" />
            </span>
            <h3 className="text-2xl font-bold mb-3 text-[var(--color-fg)]">Selling in bulk?</h3>
            <p className="text-[var(--color-fg-muted)] mb-6">Onboard your business, list products, and manage fulfillment from a single dashboard. Get verified in 1-2 business days.</p>
            <Link href="/register"><Button variant="outline">Apply to sell <ArrowRight className="size-4" /></Button></Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL STRIP */}
      <section className="bg-[var(--color-bg-muted)] py-16 border-t border-[var(--color-border)]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-1 mb-4 text-amber-500">
            {[0,1,2,3,4].map((i) => <Star key={i} className="size-5 fill-current" />)}
          </div>
          <p className="text-xl md:text-2xl font-medium leading-relaxed max-w-3xl mx-auto">
            &ldquo;Aloop made it effortless to find quality wholesalers and manage our retail orders side by side. The dashboards alone are worth the switch.&rdquo;
          </p>
          <p className="text-sm text-[var(--color-fg-muted)] mt-5">— Early access supplier</p>
        </div>
      </section>
    </div>
  );
}

// Tiny inline card for the empty state above to avoid pulling in the full Card
function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">{children}</div>;
}
