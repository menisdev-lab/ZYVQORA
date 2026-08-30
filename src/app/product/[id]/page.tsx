"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { PRODUCTS, formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { useParams, useRouter } from "next/navigation";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const p = PRODUCTS.find((x) => x.id === id);
  const s = useStore();
  const L = t[s.lang];
  const r = useRouter();
  if (!p) return <AuthGate><Nav /><p className="p-10">Not found</p></AuthGate>;
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <img src={p.image} className="h-[420px] w-full rounded-3xl object-cover" alt="" />
        <div>
          <p className="text-red-400">{p.category}</p>
          <h1 className="font-display text-5xl">{p.name}</h1>
          <p className="mt-2 text-neutral-400">Model {p.model} · {p.storage} · {p.color}</p>
          <p className="mt-4 text-2xl">{formatPKR(p.price)}</p>
          <p className="mt-2 text-sm">{p.stock > 0 ? `Available · ${p.stock} units` : "Unavailable"}</p>
          <p className="mt-4 text-neutral-300">{p.description}</p>
          <p className="mt-4 text-sm">Vendor: {p.vendor}</p>
          <div className="mt-8 flex gap-3">
            <button disabled={p.stock < 1} onClick={() => s.addCart(p)} className="rounded-full bg-red-800 px-6 py-3">{L.addCart}</button>
            <button disabled={p.stock < 1} onClick={() => { s.addCart(p); r.push("/checkout"); }} className="rounded-full border border-white/20 px-6 py-3">{L.buyNow}</button>
            <button onClick={() => s.toggleWish(p)} className="rounded-full border px-4">♡</button>
          </div>
        </div>
      </main>
      <Footer />
    </AuthGate>
  );
}
