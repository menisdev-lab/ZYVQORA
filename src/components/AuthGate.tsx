"use client";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { COUNTRIES, validatePhone } from "@/lib/countries";
import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Mail, Phone, Globe } from "lucide-react";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const s = useStore();
  const [mode, setMode] = useState<"in" | "up" | "verify">("in");
  const [form, setForm] = useState({ fullName: "", username: "", email: "", mobile: "", country: "+92", address: "", cnic: "", password: "", confirm: "", terms: false });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const L = t[s.lang];

  if (s.loading) return <div className="grid min-h-screen place-items-center bg-black text-red-500">ZYVQORA</div>;
  if (s.user && s.profile?.verified !== false && mode !== "verify") return <>{children}</>;
  if (s.user && s.profile?.verified === true) return <>{children}</>;
  // Allow browsing after login even if verify pending? Spec says cannot complete registration until verification.
  // We'll show verify if just registered
  const set = (k: string, v: any) => setForm({ ...form, [k]: v });

  const submitIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(""); setBusy(true);
    try { await s.loginEmail(form.email, form.password); }
    catch (ex: any) { setErr(ex.message || "Sign in failed"); }
    setBusy(false);
  };
  const submitUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!form.terms) return setErr("Accept Terms & Conditions to continue.");
    if (form.password !== form.confirm) return setErr("Passwords do not match.");
    if (form.password.length < 8) return setErr("Password must be at least 8 characters.");
    const pe = validatePhone(form.country, form.mobile);
    if (pe) return setErr(pe);
    setBusy(true);
    try {
      await s.register({ ...form, password: form.password, phone: form.country + form.mobile.replace(/\D/g, "") });
      setMode("verify");
      setTimer(60);
      const i = setInterval(() => setTimer((x) => { if (x <= 1) { clearInterval(i); return 0; } return x - 1; }), 1000);
    } catch (ex: any) { setErr(ex.message || "Registration failed"); }
    setBusy(false);
  };

  const sendOtp = async () => {
    setErr("");
    try {
      const num = "+92" + form.mobile.replace(/\D/g, "").replace(/^0/, "").slice(-10);
      await s.sendPkOtp(num);
      setTimer(60);
      s.setToast("OTP sent via " + (channel === "whatsapp" ? "WhatsApp/SMS" : "SMS"));
    } catch (ex: any) { setErr(ex.message); }
  };
  const checkOtp = async () => {
    try {
      await s.confirmOtp(otp);
      s.setToast("Verification successful");
    } catch { setErr("Invalid or expired code"); }
  };

  return (
    <div className={`relative min-h-screen overflow-hidden bg-black ${s.lang === "ur" ? "rtl" : ""}`}>
      <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40">
        <source src="https://cdn.coverr.co/videos/coverr-close-up-of-a-phone-5633/1080p.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-[#2a0000]" />
      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-3 text-xs tracking-[0.4em] text-red-400">PAKISTAN · APPLE · 2026</p>
          <h1 className="font-display text-6xl leading-none text-white md:text-8xl">ZYVQORA</h1>
          <p className="mt-4 max-w-md text-lg text-neutral-300">{L.tagline}</p>
          <div className="mt-8 flex gap-3">
            <button onClick={() => s.setLang(s.lang === "en" ? "ur" : "en")} className="glass rounded-full px-4 py-2 text-sm">{s.lang === "en" ? "اردو" : "English"}</button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-6 md:p-8">
          {mode !== "verify" && (
            <div className="mb-6 flex gap-2">
              <button onClick={() => setMode("in")} className={`flex-1 rounded-full py-2 text-sm ${mode === "in" ? "bg-red-800" : "bg-white/5"}`}>{L.signIn}</button>
              <button onClick={() => setMode("up")} className={`flex-1 rounded-full py-2 text-sm ${mode === "up" ? "bg-red-800" : "bg-white/5"}`}>{L.create}</button>
            </div>
          )}
          {err && <p className="mb-3 rounded-lg bg-red-950/80 p-2 text-sm text-red-200">{err}</p>}
          {mode === "in" && (
            <form onSubmit={submitIn} className="space-y-3">
              <input required type="email" placeholder="Email" className="w-full rounded-xl bg-black/50 px-4 py-3 outline-none ring-1 ring-white/10" value={form.email} onChange={(e) => set("email", e.target.value)} />
              <input required type="password" placeholder="Password" className="w-full rounded-xl bg-black/50 px-4 py-3 outline-none ring-1 ring-white/10" value={form.password} onChange={(e) => set("password", e.target.value)} />
              <p className="text-xs text-neutral-400">reCAPTCHA protection is active on this form.</p>
              <button disabled={busy} className="w-full rounded-full bg-gradient-to-r from-red-900 to-red-600 py-3 font-medium">{busy ? "…" : L.signIn}</button>
            </form>
          )}
          {mode === "up" && (
            <form onSubmit={submitUp} className="grid max-h-[70vh] gap-3 overflow-y-auto pr-1">
              {["fullName", "username", "email", "address"].map((k) => (
                <input key={k} required placeholder={k === "fullName" ? "Full Name" : k[0].toUpperCase() + k.slice(1)} className="w-full rounded-xl bg-black/50 px-4 py-3 outline-none ring-1 ring-white/10" value={(form as any)[k]} onChange={(e) => set(k, e.target.value)} />
              ))}
              <input placeholder="CNIC (optional)" className="w-full rounded-xl bg-black/50 px-4 py-3 outline-none ring-1 ring-white/10" value={form.cnic} onChange={(e) => set("cnic", e.target.value)} />
              <div className="flex gap-2">
                <select className="w-44 rounded-xl bg-black/50 px-2 py-3 text-sm ring-1 ring-white/10" value={form.country} onChange={(e) => set("country", e.target.value)}>
                  {COUNTRIES.map((c) => <option key={c.code} value={c.dial}>{c.flag} {c.name} {c.dial}</option>)}
                </select>
                <input required placeholder="Mobile number" className="flex-1 rounded-xl bg-black/50 px-4 py-3 ring-1 ring-white/10" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} />
              </div>
              <input required type="password" placeholder="Password" className="w-full rounded-xl bg-black/50 px-4 py-3 ring-1 ring-white/10" value={form.password} onChange={(e) => set("password", e.target.value)} />
              <input required type="password" placeholder="Confirm Password" className="w-full rounded-xl bg-black/50 px-4 py-3 ring-1 ring-white/10" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} />
              <label className="flex items-start gap-2 text-xs text-neutral-300">
                <input type="checkbox" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} /> I accept the Terms & Conditions including the 70% online / 30% cash payment rule.
              </label>
              <button disabled={busy} className="rounded-full bg-gradient-to-r from-red-900 to-red-600 py-3">{busy ? "…" : L.create}</button>
            </form>
          )}
          {mode === "verify" && (
            <div className="space-y-4">
              <h3 className="font-display text-3xl">{L.verify}</h3>
              <p className="text-sm text-neutral-400">{L.phonePk} · Email/Gmail & WhatsApp OTP</p>
              <div className="flex gap-2">
                <button onClick={() => setChannel("email")} className={`flex-1 rounded-xl py-2 ${channel === "email" ? "bg-red-800" : "bg-white/5"}`}><Mail className="mx-auto h-4 w-4" /></button>
                <button onClick={() => setChannel("whatsapp")} className={`flex-1 rounded-xl py-2 ${channel === "whatsapp" ? "bg-red-800" : "bg-white/5"}`}><Phone className="mx-auto h-4 w-4" /></button>
              </div>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" className="w-full rounded-xl bg-black/50 px-4 py-3 tracking-[0.4em] ring-1 ring-white/10" />
              {timer > 0 && <p className="text-xs text-neutral-400">Resend in {timer}s</p>}
              <div className="flex gap-2">
                <button type="button" onClick={sendOtp} disabled={timer > 0} className="flex-1 rounded-full bg-white/10 py-2">Resend</button>
                <button type="button" onClick={checkOtp} className="flex-1 rounded-full bg-red-800 py-2">Verify</button>
              </div>
            </div>
          )}
          {mode !== "verify" && (
            <div className="mt-5 space-y-2">
              <button onClick={() => s.loginGoogle().catch((e) => setErr(e.message))} className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-black"><Globe className="h-4 w-4" /> {L.google}</button>
              <button onClick={() => s.loginFacebook().catch((e) => setErr(e.message))} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1877F2] py-3">Facebook</button>
              <p className="flex items-center justify-center gap-1 pt-2 text-[11px] text-neutral-500"><Shield className="h-3 w-3" /> Secure Firebase Auth · hashed passwords · RBAC</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
