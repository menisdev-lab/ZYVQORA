"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { PRODUCTS, formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Page() {
  return (
    <AuthGate>
      <Home />
    </AuthGate>
  );
}

function Home() {
  const s = useStore();
  const L = t[s.lang];
  const hero = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".sec", { y: 80, opacity: 0, duration: 0.9, stagger: 0.08, scrollTrigger: { trigger: ".stack", start: "top 80%" } });
    });
    return () => ctx.revert();
  }, []);

  const featured = PRODUCTS.filter((p) => p.featured);
  const latest = PRODUCTS.slice(0, 8);

  return (
    <div className={s.lang === "ur" ? "rtl" : ""}>
      <Nav />
      {/* 1 Hero */}
      <section ref={hero} className="relative min-h-[90vh] overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-50">
          <source src="https://cdn.coverr.co/videos/coverr-using-a-smartphone-5634/1080p.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-end px-6 pb-24">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tracking-[0.5em] text-red-400">SECTION 01 · BRAND</motion.p>
          <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-7xl md:text-[9rem] leading-none">ZYVQORA</motion.h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-300">{L.tagline} Premium Apple marketplace, certified repair, and live custom covers.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/store" className="rounded-full bg-red-800 px-6 py-3">{L.store}</Link>
            <Link href="/covers" className="rounded-full border border-white/20 px-6 py-3">{L.covers}</Link>
            <Link href="/repair" className="rounded-full border border-white/20 px-6 py-3">{L.repair}</Link>
          </div>
        </div>
      </section>

      <div className="stack">
        {/* 2 Featured */}
        <section className="sec mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs tracking-[0.4em] text-red-500">SECTION 02 · FEATURED APPLE</p>
          <h2 className="font-display mt-2 text-5xl">Icons of the collection</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.id} href={"/product/" + p.id} className="group overflow-hidden rounded-3xl glass">
                <img src={p.image} alt={p.name} className="h-64 w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="p-5">
                  <p className="text-sm text-red-400">{p.category}</p>
                  <h3 className="font-display text-2xl">{p.name}</h3>
                  <p className="text-neutral-400">{formatPKR(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3 Latest */}
        <section className="sec bg-gradient-to-b from-transparent to-red-950/20 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs tracking-[0.4em] text-red-500">SECTION 03 · LATEST</p>
            <h2 className="font-display mt-2 text-5xl">Just landed</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {latest.map((p) => (
                <Link key={p.id} href={"/product/" + p.id} className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <img src={p.image} className="h-36 w-full rounded-xl object-cover" alt="" />
                  <p className="mt-2 text-sm">{p.name}</p>
                  <p className="text-xs text-neutral-400">{formatPKR(p.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Repair */}
        <section className="sec mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200" className="h-80 w-full rounded-3xl object-cover" alt="repair" />
          <div>
            <p className="text-xs tracking-[0.4em] text-red-500">SECTION 04 · REPAIR</p>
            <h2 className="font-display mt-2 text-5xl">Board-level Apple repair</h2>
            <p className="mt-4 text-neutral-300">Approved technicians only. Apply as a repair worker — admin must approve before you can serve customers.</p>
            <Link href="/repair" className="mt-6 inline-block rounded-full bg-red-800 px-6 py-3">Book / Apply</Link>
          </div>
        </section>

        {/* 5 Covers */}
        <section className="sec px-6 py-20">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600')] bg-cover p-10 md:p-16">
            <div className="glass max-w-lg rounded-3xl p-8">
              <p className="text-xs tracking-[0.4em] text-red-400">SECTION 05 · CUSTOM COVERS</p>
              <h2 className="font-display mt-2 text-5xl">Live 3D-feel designer</h2>
              <p className="mt-3 text-neutral-200">Text, color, size and image update the preview instantly.</p>
              <Link href="/covers" className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-black">Design now</Link>
            </div>
          </div>
        </section>

        {/* 6 Marketplace */}
        <section className="sec mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs tracking-[0.4em] text-red-500">SECTION 06 · PAKISTAN MAP</p>
          <h2 className="font-display mt-2 text-5xl">North Karachi se Nazimabad tak</h2>
          <p className="mt-3 max-w-2xl text-neutral-400">Search sellers, buyers and repair workers across provinces, cities and neighbourhoods — Pakistan only.</p>
          <Link href="/marketplace" className="mt-6 inline-block rounded-full border border-red-800 px-6 py-3">Open map search</Link>
        </section>

        {/* 7 Vendors */}
        <section className="sec bg-red-950/20 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs tracking-[0.4em] text-red-500">SECTION 07 · VENDORS</p>
            <h2 className="font-display mt-2 text-5xl">Sell on ZYVQORA</h2>
            <p className="mt-3 text-neutral-300">Applications go to Muhammad Umar & Syed Faaiz. No selling until an administrator approves you.</p>
            <Link href="/dashboard?apply=vendor" className="mt-6 inline-block rounded-full bg-red-800 px-6 py-3">Apply as vendor</Link>
          </div>
        </section>

        {/* 8 Bulk */}
        <section className="sec mx-auto max-w-7xl px-6 py-20">
          <div className="rounded-3xl border border-red-900/50 p-10">
            <p className="text-xs tracking-[0.4em] text-red-500">SECTION 08 · BULK DISCOUNT</p>
            <h2 className="font-display mt-2 text-5xl">More than 7 phones?</h2>
            <p className="mt-3">Automatic bulk discount ({s.bulkPct}%) — configurable by Admin. Shown clearly before checkout.</p>
          </div>
        </section>

        {/* 9 Payments */}
        <section className="sec mx-auto max-w-7xl px-6 py-16">
          <p className="text-xs tracking-[0.4em] text-red-500">SECTION 09 · PAYMENTS</p>
          <h2 className="font-display mt-2 text-4xl">Easypaisa · JazzCash · PayPal</h2>
          <p className="mt-3 text-neutral-300">{L.payRule}</p>
        </section>

        {/* 10 Trust */}
        <section className="sec mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-3">
          <p className="col-span-full text-xs tracking-[0.4em] text-red-500">SECTION 10 · TRUST</p>
          {["Firebase Auth + hashed passwords", "Role-based Admin & Vendor panels", "70/30 payment rule in Terms"].map((x) => (
            <div key={x} className="glass rounded-2xl p-6">{x}</div>
          ))}
        </section>
      </div>
      <Footer />
    </div>
  );
}
