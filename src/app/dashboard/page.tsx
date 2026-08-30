"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { useStore } from "@/lib/store";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { formatPKR } from "@/lib/products";
import { useMemo, useState } from "react";
import Link from "next/link";

export default function Dash() {
  const s = useStore();
  const [tab, setTab] = useState("profile");
  const [msg, setMsg] = useState("");
  const [conv, setConv] = useState<{ from: string; text: string; t: number; read: boolean }[]>([
    { from: "ZYVQORA Support", text: "Welcome. Ask about orders, products or repair.", t: Date.now(), read: true },
  ]);
  const mine = s.orders.filter((o) => o.email === s.user?.email);
  const send = async () => {
    if (!msg.trim()) return;
    const m = { from: s.user?.email, text: msg, t: Date.now(), read: false };
    setConv((c) => [...c, m]);
    await addDoc(collection(db, "messages"), { ...m, uid: s.user?.uid });
    setMsg("");
  };
  const applyVendor = async () => {
    await addDoc(collection(db, "applications"), { kind: "vendor", uid: s.user?.uid, email: s.user?.email, name: s.user?.displayName, status: "pending", createdAt: Date.now() });
    s.setToast("Vendor application pending admin approval");
  };
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">Dashboard</h1>
        <p className="text-neutral-400">{s.user?.email} · role {s.role}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["profile", "orders", "wishlist", "cart", "covers", "repairs", "vendor", "chat", "notifications", "language"].map((x) => (
            <button key={x} onClick={() => setTab(x)} className={`rounded-full px-3 py-1 text-sm ${tab === x ? "bg-red-800" : "bg-white/10"}`}>{x}</button>
          ))}
        </div>
        <div className="mt-8 glass rounded-3xl p-6">
          {tab === "profile" && (
            <div className="space-y-2">
              <p>Name: {s.profile?.fullName || s.user?.displayName}</p>
              <p>Username: {s.profile?.username || "—"}</p>
              <p>Address: {s.profile?.address || "Add in registration"}</p>
              <p>Phone: {s.profile?.phone || "—"}</p>
              <button onClick={() => s.logout()} className="mt-4 rounded-full bg-white/10 px-4 py-2">Sign out</button>
            </div>
          )}
          {tab === "orders" && (
            <ul className="space-y-3">
              {mine.map((o) => (
                <li key={o.id} className="rounded-xl bg-black/40 p-3">
                  <p>#{o.id.slice(0, 8)} · {o.status} · {formatPKR(o.total || 0)} · {o.method}</p>
                  <p className="text-xs text-neutral-500">Payment: {o.paymentStatus}</p>
                </li>
              ))}
              {mine.length === 0 && <p>No orders yet.</p>}
            </ul>
          )}
          {tab === "wishlist" && <Link href="/wishlist" className="underline">Open wishlist ({s.wishlist.length})</Link>}
          {tab === "cart" && <Link href="/cart" className="underline">Open cart ({s.cart.length})</Link>}
          {tab === "covers" && <Link href="/covers">Designer</Link>}
          {tab === "repairs" && <Link href="/repair">Repair centre</Link>}
          {tab === "vendor" && (
            <div>
              <p>Status: {s.profile?.vendorStatus || "not applied"}</p>
              <button onClick={applyVendor} className="mt-3 rounded-full bg-red-800 px-4 py-2">Apply as vendor</button>
            </div>
          )}
          {tab === "chat" && (
            <div>
              <div className="mb-3 max-h-64 space-y-2 overflow-y-auto">
                {conv.map((c, i) => (
                  <div key={i} className="rounded-xl bg-black/50 p-2 text-sm">
                    <p className="text-xs text-neutral-500">{c.from} · {new Date(c.t).toLocaleString()} · {c.read ? "read" : "unread"}</p>
                    {c.text}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={msg} onChange={(e) => setMsg(e.target.value)} className="flex-1 rounded bg-black p-2" placeholder="Message" />
                <button onClick={send} className="rounded-full bg-red-800 px-4">Send</button>
              </div>
            </div>
          )}
          {tab === "notifications" && (
            <ul className="space-y-2">{s.notifications.slice(0, 12).map((n) => <li key={n.id} className="text-sm">{n.title}</li>)}</ul>
          )}
          {tab === "language" && (
            <button onClick={() => s.setLang(s.lang === "en" ? "ur" : "en")} className="rounded-full bg-red-800 px-4 py-2">{s.lang === "en" ? "Switch to اردو" : "Switch to English"}</button>
          )}
        </div>
      </main>
      <Footer />
    </AuthGate>
  );
}
