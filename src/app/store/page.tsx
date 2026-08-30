"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { PRODUCTS, formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Heart } from "lucide-react";

function StoreInner() {
  const s = useStore();
  const L = t[s.lang];
  const sp = useSearchParams();
  const q0 = sp.get("q") || "";
  const [q, setQ] = useState(q0);
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("featured");
  const cats = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
  const list = useMemo(() => {
    let x = PRODUCTS.filter((p) => (cat === "All" || p.category === cat) && (p.name + p.model + p.category).toLowerCase().includes(q.toLowerCase()));
    if (sort === "price") x = [...x].sort((a, b) => a.price - b.price);
    if (sort === "name") x = [...x].sort((a, b) => a.name.localeCompare(b.name));
    return x;
  }, [q, cat, sort]);
  return (
    <div className={s.lang === "ur" ? "rtl" : ""}>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="font-display text-5xl">Apple Store</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={L.search} className="rounded-full bg-white/5 px-4 py-2 ring-1 ring-white/10" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-full bg-black px-3 py-2 ring-1 ring-white/10">{cats.map((c) => <option key={c}>{c}</option>)}</select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full bg-black px-3 py-2 ring-1 ring-white/10">
            <option value="featured">Featured</option><option value="price">Price</option><option value="name">Name</option>
          </select>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <div key={p.id} className="glass overflow-hidden rounded-2xl">
              <Link href={"/product/" + p.id}><img src={p.image} className="h-48 w-full object-cover" alt="" /></Link>
              <div className="p-4">
                <p className="text-xs text-red-400">{p.category} · {p.storage} · {p.color}</p>
                <h3 className="font-medium">{p.name}</h3>
                <p className="text-sm text-neutral-400">{formatPKR(p.price)} · {p.stock > 0 ? "In stock" : "Out"}</p>
                <p className="text-xs text-neutral-500">Seller: {p.vendor}</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => s.addCart(p)} className="flex-1 rounded-full bg-red-800 py-1.5 text-sm">{L.addCart}</button>
                  <button onClick={() => s.toggleWish(p)} className="rounded-full bg-white/10 p-2"><Heart className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default function StorePage() {
  return <AuthGate><Suspense><StoreInner /></Suspense></AuthGate>;
}
