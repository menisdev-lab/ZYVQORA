"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const MODELS = ["iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro", "iPhone 14", "iPhone 13"];
const TYPES = ["Matte", "Glossy", "Clear", "Leather"];
const DESIGNS = ["#111", "#8B0000", "#1a1a1a", "linear-gradient(135deg,#8B0000,#000)", "#c41e3a"];

export default function CoversPage() {
  const s = useStore();
  const r = useRouter();
  const [model, setModel] = useState(MODELS[0]);
  const [type, setType] = useState(TYPES[0]);
  const [design, setDesign] = useState(DESIGNS[1]);
  const [text, setText] = useState("ZYVQORA");
  const [color, setColor] = useState("#ffffff");
  const [size, setSize] = useState(22);
  const [pos, setPos] = useState({ x: 40, y: 180 });
  const [img, setImg] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const drag = useRef(false);
  const price = 4999;

  const custom = { model, type, design, text, color, size, pos, img };
  const product = { id: "cover-" + model, name: "Custom Cover " + model, model, category: "Covers", storage: "—", color: type, price, stock: 99, description: JSON.stringify(custom), image: img || "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800", vendor: "ZYVQORA Studio", vendorId: "official" };

  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl">Live cover designer</h1>
          <p className="mt-2 text-neutral-400">Every change updates the preview instantly.</p>
          <div className="mt-6 space-y-4">
            <label className="block text-sm">Model
              <select className="mt-1 w-full rounded bg-black p-2 ring-1 ring-white/10" value={model} onChange={(e) => setModel(e.target.value)}>{MODELS.map((m) => <option key={m}>{m}</option>)}</select>
            </label>
            <label className="block text-sm">Cover type
              <select className="mt-1 w-full rounded bg-black p-2 ring-1 ring-white/10" value={type} onChange={(e) => setType(e.target.value)}>{TYPES.map((m) => <option key={m}>{m}</option>)}</select>
            </label>
            <div className="flex gap-2">{DESIGNS.map((d) => <button key={d} onClick={() => setDesign(d)} className="h-8 w-8 rounded-full ring-2 ring-white/20" style={{ background: d }} />)}</div>
            <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => setImg(rd.result as string); rd.readAsDataURL(f); }} />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Custom text" className="w-full rounded bg-black p-2 ring-1 ring-white/10" />
            <div className="flex items-center gap-3">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
              <input type="range" min={10} max={48} value={size} onChange={(e) => setSize(+e.target.value)} />
              <span>{size}px</span>
            </div>
            <input type="number" min={1} value={qty} onChange={(e) => setQty(+e.target.value)} className="w-24 rounded bg-black p-2" />
            <div className="flex gap-3">
              <button onClick={() => s.addCart(product as any, qty, custom)} className="rounded-full bg-red-800 px-5 py-2">Add to Cart</button>
              <button onClick={() => { s.addCart(product as any, qty, custom); r.push("/checkout"); }} className="rounded-full border px-5 py-2">Buy Now</button>
            </div>
            <div className="glass rounded-xl p-4 text-sm">
              <p>Summary: {model} · {type} · “{text}” · {color} · {size}px · Qty {qty} · Rs {price * qty}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative h-[520px] w-[260px] overflow-hidden rounded-[3rem] border-[10px] border-neutral-800 shadow-2xl"
            style={{ background: design }}
            onMouseDown={() => { drag.current = true; }}
            onMouseUp={() => { drag.current = false; }}
            onMouseMove={(e) => { if (!drag.current) return; const rec = (e.currentTarget as HTMLDivElement).getBoundingClientRect(); setPos({ x: e.clientX - rec.left - 40, y: e.clientY - rec.top - 10 }); }}
          >
            {img && <img src={img} className="absolute inset-0 h-full w-full object-cover opacity-70" alt="" />}
            <div className="absolute left-1/2 top-3 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
            <p style={{ position: "absolute", left: pos.x, top: pos.y, color, fontSize: size, fontWeight: 600, cursor: "move" }}>{text}</p>
          </div>
        </div>
      </main>
      <Footer />
    </AuthGate>
  );
}
