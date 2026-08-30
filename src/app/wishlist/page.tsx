"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import Link from "next/link";

export default function Wish() {
  const s = useStore();
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-5xl">Wishlist</h1>
        {s.wishlist.length === 0 && <p className="mt-6 text-neutral-500">Nothing saved.</p>}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {s.wishlist.map((p) => (
            <div key={p.id} className="glass flex gap-3 rounded-2xl p-3">
              <img src={p.image} className="h-24 w-24 rounded-xl object-cover" alt="" />
              <div>
                <Link href={"/product/" + p.id}>{p.name}</Link>
                <p className="text-sm">{formatPKR(p.price)}</p>
                <button onClick={() => s.addCart(p)} className="mt-2 text-sm text-red-400">Add to cart</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </AuthGate>
  );
}
