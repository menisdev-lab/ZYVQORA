"use client";
import AuthGate from "@/components/AuthGate";
import { Nav } from "@/components/Shell";
import { useStore } from "@/lib/store";

export default function VendorPage() {
  const s = useStore();
  if (s.role !== "vendor" && s.role !== "admin") {
    return <AuthGate><Nav /><p className="p-10">Vendor panel locked until an administrator approves your application.</p></AuthGate>;
  }
  const mine = s.orders.filter((o) => (o.items || []).some((i: any) => i.vendor));
  return (
    <AuthGate>
      <Nav />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="font-display text-5xl">Vendor dashboard</h1>
        <p className="text-neutral-400">Admin remains the highest authority.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-2xl p-4">Orders {mine.length}</div>
          <div className="glass rounded-2xl p-4">Products assigned</div>
          <div className="glass rounded-2xl p-4">Inquiries via chat</div>
        </div>
        <ul className="mt-6 space-y-2">{mine.map((o) => <li key={o.id} className="glass rounded-xl p-3">#{o.id} {o.status}</li>)}</ul>
      </main>
    </AuthGate>
  );
}
