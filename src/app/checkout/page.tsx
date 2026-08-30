"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { formatPKR } from "@/lib/products";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useState } from "react";

const METHODS = ["Easypaisa", "JazzCash", "PayPal", "Bank Transfer"];

export default function CheckoutPage() {
  const s = useStore();
  const r = useRouter();
  const [method, setMethod] = useState("Easypaisa");
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [pay, setPay] = useState({ account: "", name: "", pin: "", email: "" });
  const phones = s.cart.filter((c) => c.product.phones).reduce((a, c) => a + c.qty, 0);
  const sub = s.cart.reduce((a, c) => a + c.product.price * c.qty, 0);
  const bulk = phones > 7;
  const disc = bulk ? Math.round(sub * s.bulkPct / 100) : 0;
  const total = sub - disc;
  const online = Math.round(total * 0.7);
  const cash = total - online;

  const validate = () => {
    if (!s.cart.length) return "Cart is empty";
    if (!terms) return "You must acknowledge Terms & Conditions (70% online / 30% cash).";
    if (method === "Easypaisa" || method === "JazzCash") {
      if (!/^03\d{9}$/.test(pay.account.replace(/\s/g, "")) && !/^03\d{9}$/.test(pay.account)) return method + " requires a valid 03XXXXXXXXX wallet number.";
      if (pay.name.length < 3) return "Account title is required.";
    }
    if (method === "PayPal" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pay.email)) return "Valid PayPal email required.";
    if (method === "Bank Transfer" && pay.account.length < 8) return "IBAN / account number required.";
    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (v) { setErr(v); return; }
    setBusy(true);
    try {
      const id = await s.placeOrder({
        customer: s.profile?.fullName || s.user?.displayName,
        username: s.profile?.username,
        email: s.user?.email,
        mobile: s.profile?.phone,
        address: s.profile?.address,
        items: s.cart.map((c) => ({ id: c.product.id, name: c.product.name, image: c.product.image, qty: c.qty, price: c.product.price, custom: c.custom, vendor: c.product.vendor })),
        subtotal: sub, discount: disc, total, online, cash, method, paymentStatus: "awaiting_gateway",
        notify: ["umarmuhmmadali90@gmail.com", "syedfaaizali333@gmail.com"],
      });
      s.setToast("Order saved · awaiting real payment confirmation · #" + id);
      r.push("/dashboard?order=" + id);
    } catch (ex: any) { setErr(ex.message || "Order failed. Payment was not marked successful."); }
    setBusy(false);
  };

  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-5xl">Checkout</h1>
        <p className="mt-4 rounded-xl bg-red-950/50 p-4 text-sm">70% of the order amount must be paid online and the remaining 30% can be paid in cash. Payment is never marked successful unless the gateway confirms it.</p>
        {bulk && <p className="mt-3 text-red-400">Bulk Purchase Discount Applied — {s.bulkPct}%</p>}
        <p className="mt-4">Total {formatPKR(total)} · Online {formatPKR(online)} · Cash {formatPKR(cash)}</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            {METHODS.map((m) => <button type="button" key={m} onClick={() => setMethod(m)} className={`rounded-full px-4 py-2 ${method === m ? "bg-red-800" : "bg-white/10"}`}>{m}</button>)}
          </div>
          {(method === "Easypaisa" || method === "JazzCash") && (
            <div className="space-y-2 glass rounded-2xl p-4">
              <input placeholder={method + " mobile 03XXXXXXXXX"} className="w-full rounded bg-black px-3 py-2" value={pay.account} onChange={(e) => setPay({ ...pay, account: e.target.value })} />
              <input placeholder="Account title" className="w-full rounded bg-black px-3 py-2" value={pay.name} onChange={(e) => setPay({ ...pay, name: e.target.value })} />
            </div>
          )}
          {method === "PayPal" && <input placeholder="PayPal email" className="w-full rounded bg-black px-3 py-2" value={pay.email} onChange={(e) => setPay({ ...pay, email: e.target.value })} />}
          {method === "Bank Transfer" && <input placeholder="IBAN" className="w-full rounded bg-black px-3 py-2" value={pay.account} onChange={(e) => setPay({ ...pay, account: e.target.value })} />}
          <label className="flex gap-2 text-sm"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> I accept Terms & Conditions including the 70/30 payment rule.</label>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button disabled={busy} className="rounded-full bg-red-800 px-6 py-3">{busy ? "Processing…" : "Place order"}</button>
        </form>
      </main>
      <Footer />
    </AuthGate>
  );
}
