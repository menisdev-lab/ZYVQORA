"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import Link from "next/link";

export default function CartPage() {
  const s = useStore();
  const phones = s.cart.filter((c) => c.product.phones).reduce((a, c) => a + c.qty, 0);
  const sub = s.cart.reduce((a, c) => a + c.product.price * c.qty, 0);
  const bulk = phones > 7;
  const disc = bulk ? Math.round(sub * s.bulkPct / 100) : 0;
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="font-display text-5xl">Cart</h1>
        {s.cart.length === 0 && <p className="mt-8 text-neutral-400">Your cart is empty.</p>}
        <ul className="mt-6 space-y-4">
          {s.cart.map((c) => (
            <li key={c.product.id} className="flex items-center gap-4 glass rounded-2xl p-3">
              <img src={c.product.image} className="h-20 w-20 rounded-xl object-cover" alt="" />
              <div className="flex-1">
                <p>{c.product.name}</p>
                {c.custom && <p className="text-xs text-red-300">Custom cover · {c.custom.model} · {c.custom.text}</p>}
                <p className="text-sm text-neutral-400">{formatPKR(c.product.price)}</p>
              </div>
              <input type="number" min={1} value={c.qty} onChange={(e) => s.setQty(c.product.id, Number(e.target.value))} className="w-16 rounded bg-black px-2 py-1" />
              <button onClick={() => s.removeCart(c.product.id)}>✕</button>
            </li>
          ))}
        </ul>
        {s.cart.length > 0 && (
          <div className="mt-8 space-y-2">
            <p>Subtotal {formatPKR(sub)}</p>
            {bulk && <p className="text-red-400">Bulk Purchase Discount Applied ({s.bulkPct}%) − {formatPKR(disc)}</p>}
            <p className="text-xl">Total {formatPKR(sub - disc)}</p>
            <p className="text-sm text-neutral-400">Online 70% {formatPKR(Math.round((sub - disc) * 0.7))} · Cash 30% {formatPKR(Math.round((sub - disc) * 0.3))}</p>
            <Link href="/checkout" className="mt-4 inline-block rounded-full bg-red-800 px-6 py-3">Checkout</Link>
          </div>
        )}
      </main>
      <Footer />
    </AuthGate>
  );
}
