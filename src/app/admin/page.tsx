"use client";
import AuthGate from "@/components/AuthGate";
import { Nav } from "@/components/Shell";
import { useStore } from "@/lib/store";
import { ADMIN_EMAILS } from "@/lib/firebase";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatPKR, PRODUCTS } from "@/lib/products";
import { useEffect, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const STATUSES = ["Pending", "Confirmed", "Processing", "Ready", "Shipped", "Completed", "Cancelled"];

export default function AdminPage() {
  const s = useStore();
  const [tab, setTab] = useState("overview");
  const [log, setLog] = useState<any[]>([]);
  const allowed = s.role === "admin";

  useEffect(() => {
    if (s.loading) return;
    if (!allowed) {
      addDoc(collection(db, "securityLogs"), {
        type: "Unauthorized Admin Access Attempt",
        time: Date.now(),
        email: s.user?.email || "anonymous",
        uid: s.user?.uid || null,
        status: "blocked",
      }).catch(() => {});
    }
  }, [allowed, s.loading, s.user]);

  if (s.loading) return <div className="grid min-h-screen place-items-center">…</div>;
  if (!allowed) {
    return (
      <AuthGate>
        <Nav />
        <main className="mx-auto max-w-lg px-4 py-20 text-center">
          <h1 className="font-display text-4xl text-red-500">Access denied</h1>
          <p className="mt-4 text-neutral-400">This attempt has been logged for administrators as an Unauthorized Admin Access Attempt.</p>
        </main>
      </AuthGate>
    );
  }

  const phonesSold = s.orders.reduce((a, o) => a + (o.items || []).filter((i: any) => (i.name || "").includes("iPhone")).reduce((x: number, i: any) => x + (i.qty || 0), 0), 0);
  const pending = s.orders.filter((o) => o.status === "Pending").length;
  const done = s.orders.filter((o) => o.status === "Completed").length;
  const cancelled = s.orders.filter((o) => o.status === "Cancelled").length;
  const chart = [
    { n: "Mon", v: 12 }, { n: "Tue", v: 18 }, { n: "Wed", v: 9 }, { n: "Thu", v: 22 }, { n: "Fri", v: 30 }, { n: "Sat", v: 16 }, { n: "Sun", v: 11 },
  ];

  const setStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, "orders", id), { status });
    await addDoc(collection(db, "notifications"), { type: "order-status", title: "Order " + id + " → " + status, createdAt: Date.now() });
  };
  const appAct = async (id: string, status: string) => {
    await updateDoc(doc(db, "applications", id), { status });
  };

  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-5xl">Admin control</h1>
        <p className="text-sm text-neutral-400">Authorized: Muhammad Umar · Syed Faaiz Bin Shan e Ali</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["overview", "orders", "vendors", "users", "products", "discounts", "payments", "security", "content"].map((x) => (
            <button key={x} onClick={() => setTab(x)} className={`rounded-full px-3 py-1 text-sm ${tab === x ? "bg-red-800" : "bg-white/10"}`}>{x}</button>
          ))}
        </div>
        {tab === "overview" && (
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["Users", "—"], ["Vendors", s.applications.filter((a) => a.kind === "vendor" && a.status === "approved").length],
              ["Products", PRODUCTS.length], ["Phones sold", phonesSold], ["Orders", s.orders.length],
              ["Pending", pending], ["Completed", done], ["Cancelled", cancelled],
              ["Repair apps", s.applications.filter((a) => a.kind === "repair").length],
              ["Vendor apps", s.applications.filter((a) => a.status === "pending").length],
            ].map(([k, v]) => (
              <div key={k as string} className="glass rounded-2xl p-4"><p className="text-xs text-neutral-400">{k}</p><p className="text-2xl">{v as any}</p></div>
            ))}
            <div className="glass col-span-full h-64 rounded-2xl p-4">
              <p className="mb-2 text-sm">Daily / weekly sales</p>
              <ResponsiveContainer width="100%" height="90%">
                <AreaChart data={chart}><XAxis dataKey="n" stroke="#666" /><YAxis stroke="#666" /><Tooltip /><Area dataKey="v" stroke="#c41e3a" fill="#8B0000" /></AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {tab === "orders" && (
          <div className="mt-6 space-y-3">
            {s.orders.map((o) => (
              <div key={o.id} className="glass rounded-xl p-4 text-sm">
                <p className="font-medium">#{o.id} · {o.customer} · {o.email} · {formatPKR(o.total || 0)}</p>
                <p className="text-neutral-400">{o.method} · {o.paymentStatus} · {o.mobile} · {o.address}</p>
                <ul className="mt-2">{(o.items || []).map((i: any, idx: number) => <li key={idx}>{i.qty}× {i.name} {i.custom ? JSON.stringify(i.custom) : ""}</li>)}</ul>
                <select className="mt-2 bg-black" value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                  {STATUSES.map((st) => <option key={st}>{st}</option>)}
                </select>
              </div>
            ))}
          </div>
        )}
        {tab === "vendors" && (
          <div className="mt-6 space-y-3">
            {s.applications.map((a) => (
              <div key={a.id} className="glass rounded-xl p-4">
                <p>{a.kind} · {a.name} · {a.email} · {a.status}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["approved", "rejected", "removed", "suspended", "restored"].map((st) => (
                    <button key={st} onClick={() => appAct(a.id, st)} className="rounded-full bg-white/10 px-3 py-1 text-xs">{st}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "discounts" && (
          <div className="mt-6">
            <p>Bulk discount % (applies when more than 7 phones)</p>
            <input type="number" value={s.bulkPct} onChange={(e) => s.setBulkPct(Number(e.target.value))} className="mt-2 rounded bg-black p-2" />
          </div>
        )}
        {tab === "security" && (
          <div className="mt-6">
            <h2 className="text-xl text-red-400">Unauthorized Admin Access Attempt</h2>
            <p className="text-sm text-neutral-400">Attempts by non-admins are written to Firestore <code>securityLogs</code> with time, account and blocked status.</p>
            <p className="mt-2 text-xs">Admin emails (server-side also): {ADMIN_EMAILS.join(" · ")}</p>
          </div>
        )}
        {tab === "products" && <p className="mt-6">Catalog seeded with {PRODUCTS.length} Apple SKUs. Edit/delete via Firestore products collection in production.</p>}
        {tab === "payments" && <p className="mt-6">Orders expose method, online 70% and cash 30% amounts. Gateways confirm before success.</p>}
        {tab === "content" && <p className="mt-6">Manage Terms from /terms. Payment methods: Easypaisa, JazzCash, PayPal, Bank.</p>}
        {tab === "users" && <p className="mt-6">User records live in Firestore users. Suspend via role flags.</p>}
      </main>
    </AuthGate>
  );
}
