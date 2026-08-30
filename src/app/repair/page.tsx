"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { useStore } from "@/lib/store";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useState } from "react";

export default function RepairPage() {
  const s = useStore();
  const [tab, setTab] = useState<"book" | "apply">("book");
  const [form, setForm] = useState({ device: "iPhone 16", issue: "", address: "", skills: "", experience: "", services: "" });
  const [ok, setOk] = useState("");
  const book = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, "repairRequests"), { ...form, user: s.user?.uid, email: s.user?.email, status: "pending", createdAt: Date.now() });
    await addDoc(collection(db, "notifications"), { type: "repair", title: "New repair request", to: "admin", createdAt: Date.now() });
    setOk("Repair request submitted.");
  };
  const apply = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, "applications"), { kind: "repair", name: s.profile?.fullName || s.user?.displayName, email: s.user?.email, uid: s.user?.uid, ...form, status: "pending", createdAt: Date.now() });
    setOk("Application sent to Admin. You cannot provide services until approved.");
  };
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-5xl">Mobile Repairing</h1>
        <div className="mt-6 flex gap-2">
          <button onClick={() => setTab("book")} className={`rounded-full px-4 py-2 ${tab === "book" ? "bg-red-800" : "bg-white/10"}`}>Request repair</button>
          <button onClick={() => setTab("apply")} className={`rounded-full px-4 py-2 ${tab === "apply" ? "bg-red-800" : "bg-white/10"}`}>Become a repair worker</button>
        </div>
        {ok && <p className="mt-4 text-red-300">{ok}</p>}
        {tab === "book" ? (
          <form onSubmit={book} className="mt-6 space-y-3">
            <input className="w-full rounded bg-black p-3 ring-1 ring-white/10" value={form.device} onChange={(e) => setForm({ ...form, device: e.target.value })} placeholder="Device" />
            <textarea className="w-full rounded bg-black p-3 ring-1 ring-white/10" value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} placeholder="Issue" required />
            <input className="w-full rounded bg-black p-3 ring-1 ring-white/10" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" required />
            <button className="rounded-full bg-red-800 px-6 py-3">Submit request</button>
          </form>
        ) : (
          <form onSubmit={apply} className="mt-6 space-y-3">
            <input className="w-full rounded bg-black p-3 ring-1 ring-white/10" placeholder="Skills" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} required />
            <input className="w-full rounded bg-black p-3 ring-1 ring-white/10" placeholder="Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
            <input className="w-full rounded bg-black p-3 ring-1 ring-white/10" placeholder="Services offered" value={form.services} onChange={(e) => setForm({ ...form, services: e.target.value })} required />
            <button className="rounded-full bg-red-800 px-6 py-3">Submit application</button>
          </form>
        )}
      </main>
      <Footer />
    </AuthGate>
  );
}
