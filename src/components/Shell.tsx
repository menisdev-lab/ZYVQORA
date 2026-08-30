"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Footer() {
  const { lang } = useStore();
  const L = t[lang];
  return (
    <footer className="border-t border-red-950 bg-black px-6 py-12 text-center">
      <p className="font-display text-4xl text-red-500">ZYVQORA</p>
      <p className="mt-4 text-sm text-neutral-400">{L.footerCopy}</p>
      <p className="mt-1 text-sm text-neutral-300">{L.madeBy}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-neutral-500">
        <Link href="/terms">Terms</Link>
        <Link href="/store">Store</Link>
        <Link href="/repair">Repair</Link>
        <Link href="/covers">Covers</Link>
        <Link href="/marketplace">Marketplace</Link>
      </div>
    </footer>
  );
}

export function Nav() {
  const s = useStore();
  const L = t[s.lang];
  const r = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const links = [
    ["/", "Home"],
    ["/store", L.store],
    ["/repair", L.repair],
    ["/covers", L.covers],
    ["/marketplace", L.market],
    ["/dashboard", L.dashboard],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-red-950/60 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="font-display text-2xl tracking-wide text-white">ZY<span className="text-red-600">VQORA</span></Link>
        <nav className="hidden items-center gap-4 text-sm text-neutral-300 md:flex">
          {links.map(([h, l]) => <Link key={h} href={h} className="hover:text-white">{l}</Link>)}
          {s.role === "admin" && <Link href="/admin" className="text-red-400">{L.admin}</Link>}
          {s.role === "vendor" && <Link href="/vendor">{L.vendor}</Link>}
        </nav>
        <form className="hidden flex-1 md:block" onSubmit={(e) => { e.preventDefault(); r.push("/store?q=" + encodeURIComponent(q)); }}>
          <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 ring-1 ring-white/10">
            <Search className="h-4 w-4 text-neutral-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={L.search} className="w-full bg-transparent text-sm outline-none" />
          </div>
        </form>
        <button onClick={() => s.setLang(s.lang === "en" ? "ur" : "en")} className="rounded-full px-3 py-1 text-xs ring-1 ring-red-900">{s.lang === "en" ? "اردو" : "EN"}</button>
        <Link href="/wishlist"><Heart className="h-5 w-5" /></Link>
        <Link href="/cart" className="relative"><ShoppingBag className="h-5 w-5" />{s.cart.length > 0 && <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-red-700 text-[10px]">{s.cart.reduce((a, c) => a + c.qty, 0)}</span>}</Link>
        <Link href="/dashboard"><User className="h-5 w-5" /></Link>
        <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && (
        <div className="flex flex-col gap-2 px-4 pb-4 md:hidden">
          {links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
        </div>
      )}
    </header>
  );
}
