"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signInWithPopup, signOut, RecaptchaVerifier, signInWithPhoneNumber, User,
  updateProfile, sendEmailVerification,
} from "firebase/auth";
import { doc, getDoc, setDoc, collection, addDoc, onSnapshot, query, orderBy, updateDoc, serverTimestamp, where } from "firebase/firestore";
import { auth, db, googleProvider, facebookProvider, ADMIN_EMAILS } from "./firebase";
import { Lang } from "./i18n";
import { Product } from "./products";

export type Role = "user" | "admin" | "vendor" | "repair";
export type CartItem = { product: Product; qty: number; custom?: any };

type Ctx = {
  user: User | null;
  profile: any;
  role: Role;
  loading: boolean;
  lang: Lang;
  setLang: (l: Lang) => void;
  cart: CartItem[];
  wishlist: Product[];
  addCart: (p: Product, qty?: number, custom?: any) => void;
  removeCart: (id: string) => void;
  setQty: (id: string, q: number) => void;
  toggleWish: (p: Product) => void;
  bulkPct: number;
  setBulkPct: (n: number) => void;
  loginEmail: (e: string, p: string) => Promise<void>;
  register: (data: any) => Promise<User>;
  loginGoogle: () => Promise<void>;
  loginFacebook: () => Promise<void>;
  logout: () => Promise<void>;
  sendPkOtp: (phone: string) => Promise<any>;
  confirmOtp: (code: string) => Promise<void>;
  orders: any[];
  notifications: any[];
  applications: any[];
  placeOrder: (payload: any) => Promise<string>;
  toast: string | null;
  setToast: (s: string | null) => void;
  recaptchaReady: boolean;
};

const C = createContext<Ctx>(null as any);
export const useStore = () => useContext(C);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [bulkPct, setBulkPct] = useState(8);
  const [orders, setOrders] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<any>(null);
  const [recaptchaReady] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists()) setProfile(snap.data());
        else {
          const isAdmin = ADMIN_EMAILS.includes((u.email || "").toLowerCase());
          const p = { uid: u.uid, email: u.email, name: u.displayName, role: isAdmin ? "admin" : "user", verified: u.emailVerified, createdAt: Date.now() };
          await setDoc(doc(db, "users", u.uid), p, { merge: true });
          setProfile(p);
        }
      } else setProfile(null);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    try {
      const qy = query(collection(db, "orders"), orderBy("createdAt", "desc"));
      return onSnapshot(qy, (s) => setOrders(s.docs.map((d) => ({ id: d.id, ...d.data() }))));
    } catch { return; }
  }, []);
  useEffect(() => {
    try {
      const qy = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
      return onSnapshot(qy, (s) => setNotifications(s.docs.map((d) => ({ id: d.id, ...d.data() }))));
    } catch { return; }
  }, []);
  useEffect(() => {
    try {
      return onSnapshot(collection(db, "applications"), (s) => setApplications(s.docs.map((d) => ({ id: d.id, ...d.data() }))));
    } catch { return; }
  }, []);

  useEffect(() => {
    const c = localStorage.getItem("zyvqora-cart");
    const w = localStorage.getItem("zyvqora-wish");
    const l = localStorage.getItem("zyvqora-lang");
    const b = localStorage.getItem("zyvqora-bulk");
    if (c) setCart(JSON.parse(c));
    if (w) setWishlist(JSON.parse(w));
    if (l === "ur" || l === "en") setLang(l);
    if (b) setBulkPct(Number(b));
  }, []);
  useEffect(() => { localStorage.setItem("zyvqora-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("zyvqora-wish", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("zyvqora-lang", lang); }, [lang]);
  useEffect(() => { localStorage.setItem("zyvqora-bulk", String(bulkPct)); }, [bulkPct]);

  const role: Role = useMemo(() => {
    const email = (user?.email || "").toLowerCase();
    if (ADMIN_EMAILS.includes(email) || profile?.role === "admin") return "admin";
    if (profile?.role === "vendor" && profile?.vendorStatus === "approved") return "vendor";
    if (profile?.role === "repair" && profile?.repairStatus === "approved") return "repair";
    return "user";
  }, [user, profile]);

  const addCart = (p: Product, qty = 1, custom?: any) => {
    setCart((prev) => {
      const i = prev.findIndex((x) => x.product.id === p.id && JSON.stringify(x.custom) === JSON.stringify(custom));
      if (i >= 0) { const n = [...prev]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n; }
      return [...prev, { product: p, qty, custom }];
    });
    setToast("Added to cart");
  };
  const removeCart = (id: string) => setCart((p) => p.filter((x) => x.product.id !== id));
  const setQty = (id: string, q: number) => setCart((p) => p.map((x) => x.product.id === id ? { ...x, qty: Math.max(1, q) } : x));
  const toggleWish = (p: Product) => {
    setWishlist((w) => w.some((x) => x.id === p.id) ? w.filter((x) => x.id !== p.id) : [...w, p]);
  };

  const loginEmail = async (e: string, p: string) => { await signInWithEmailAndPassword(auth, e, p); };
  const register = async (data: any) => {
    const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
    await updateProfile(cred.user, { displayName: data.fullName });
    try { await sendEmailVerification(cred.user); } catch {}
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid, ...data, password: undefined, role: "user", verified: false, createdAt: Date.now(),
    });
    return cred.user;
  };
  const loginGoogle = async () => { await signInWithPopup(auth, googleProvider); };
  const loginFacebook = async () => { await signInWithPopup(auth, facebookProvider); };
  const logout = async () => { await signOut(auth); };

  const sendPkOtp = async (phone: string) => {
    const n = phone.replace(/\D/g, "");
    if (!n.startsWith("92") && n.length === 10) phone = "+92" + n;
    if (!phone.startsWith("+92")) throw new Error("Only Pakistan +92 numbers are allowed for phone verification.");
    (window as any).recaptchaVerifier = (window as any).recaptchaVerifier || new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
    const conf = await signInWithPhoneNumber(auth, phone.startsWith("+") ? phone : "+92" + n, (window as any).recaptchaVerifier);
    setConfirmation(conf);
    return conf;
  };
  const confirmOtp = async (code: string) => {
    if (!confirmation) throw new Error("Request a code first");
    await confirmation.confirm(code);
  };

  const placeOrder = async (payload: any) => {
    const ref = await addDoc(collection(db, "orders"), { ...payload, createdAt: Date.now(), status: "Pending", paymentStatus: payload.paymentStatus || "partial" });
    await addDoc(collection(db, "notifications"), {
      type: "order", title: "New order " + ref.id, to: "admin", createdAt: Date.now(),
      emails: ADMIN_EMAILS, orderId: ref.id,
    });
    setCart([]);
    return ref.id;
  };

  return (
    <C.Provider value={{ user, profile, role, loading, lang, setLang, cart, wishlist, addCart, removeCart, setQty, toggleWish, bulkPct, setBulkPct, loginEmail, register, loginGoogle, loginFacebook, logout, sendPkOtp, confirmOtp, orders, notifications, applications, placeOrder, toast, setToast, recaptchaReady }}>
      {children}
      <div id="recaptcha-container" />
    </C.Provider>
  );
}
