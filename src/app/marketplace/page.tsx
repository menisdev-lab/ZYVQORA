"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { PAKISTAN } from "@/lib/pakistan";
import { useMemo, useState } from "react";

const SAMPLE = [
  { kind: "seller", name: "Karachi Apple Hub", area: "North Karachi", city: "Karachi", province: "Sindh", info: "iPhone 16 / 15 stock" },
  { kind: "seller", name: "Nazimabad Mobiles", area: "Nazimabad", city: "Karachi", province: "Sindh", info: "Used + new Apple" },
  { kind: "buyer", name: "Ali R.", area: "North Nazimabad", city: "Karachi", province: "Sindh", info: "Looking for iPhone 14 Pro" },
  { kind: "repair", name: "BoardFix DHA", area: "DHA", city: "Karachi", province: "Sindh", info: "Face ID / charging port" },
  { kind: "seller", name: "Lahore Gadgets", area: "Gulberg", city: "Lahore", province: "Punjab", info: "MacBook certified" },
  { kind: "repair", name: "Watch Lab", area: "F-7", city: "Islamabad", province: "Punjab", info: "Apple Watch service" },
];

export default function MarketPage() {
  const [q, setQ] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [kind, setKind] = useState("all");
  const provinces = Array.from(new Set(PAKISTAN.map((p) => p.province)));
  const cities = PAKISTAN.filter((p) => !province || p.province === province);
  const areas = cities.find((c) => c.city === city)?.areas || [];
  const results = useMemo(() => {
    const blob = (q + " " + area + " " + city).toLowerCase();
    return SAMPLE.filter((s) => {
      if (kind !== "all" && s.kind !== kind) return false;
      if (province && s.province !== province) return false;
      if (city && s.city !== city) return false;
      if (area && s.area !== area && !s.area.toLowerCase().includes(area.toLowerCase())) return false;
      if (q && !(s.area + s.city + s.name + s.info).toLowerCase().includes(q.toLowerCase()) && !blob.includes(s.area.toLowerCase())) return false;
      return true;
    });
  }, [q, province, city, area, kind]);
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-5xl">Pakistan marketplace</h1>
        <p className="mt-2 text-neutral-400">Example: “North Karachi se Nazimabad tak kaun mobile sell kar raha hai?”</p>
        <div className="mt-6 grid gap-3 md:grid-cols-5">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Urdu / English search" className="rounded-xl bg-black p-3 ring-1 ring-white/10 md:col-span-2" />
          <select value={province} onChange={(e) => { setProvince(e.target.value); setCity(""); setArea(""); }} className="rounded-xl bg-black p-3">
            <option value="">Province</option>{provinces.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select value={city} onChange={(e) => { setCity(e.target.value); setArea(""); }} className="rounded-xl bg-black p-3">
            <option value="">City</option>{cities.map((c) => <option key={c.city}>{c.city}</option>)}
          </select>
          <select value={area} onChange={(e) => setArea(e.target.value)} className="rounded-xl bg-black p-3">
            <option value="">Area</option>{areas.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="mt-4 flex gap-2">
          {["all", "seller", "buyer", "repair"].map((k) => <button key={k} onClick={() => setKind(k)} className={`rounded-full px-4 py-1 text-sm ${kind === k ? "bg-red-800" : "bg-white/10"}`}>{k}</button>)}
        </div>
        <div className="mt-8 overflow-hidden rounded-3xl border border-red-900/40">
          <svg viewBox="0 0 400 280" className="h-56 w-full bg-[#120000]">
            <path d="M210 20 L250 50 L280 90 L270 140 L240 200 L200 250 L160 230 L140 180 L120 120 L150 60 Z" fill="#3a0000" stroke="#c41e3a" />
            <text x="190" y="130" fill="#fff" fontSize="12">Pakistan</text>
          </svg>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {results.map((s) => (
            <div key={s.name} className="glass rounded-2xl p-4">
              <p className="text-xs uppercase text-red-400">{s.kind}</p>
              <h3 className="text-lg">{s.name}</h3>
              <p className="text-sm text-neutral-400">{s.area}, {s.city}</p>
              <p className="mt-2 text-sm">{s.info}</p>
            </div>
          ))}
          {results.length === 0 && <p className="text-neutral-500">No public listings in this area.</p>}
        </div>
      </main>
      <Footer />
    </AuthGate>
  );
}
