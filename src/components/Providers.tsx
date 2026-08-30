"use client";
import { StoreProvider, useStore } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

function Toast() {
  const { toast, setToast } = useStore();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast, setToast]);
  return (
    <AnimatePresence>
      {toast && (
        <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-red-900/50 bg-black/80 px-5 py-2 text-sm text-white shadow-lg backdrop-blur">
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      {children}
      <Toast />
    </StoreProvider>
  );
}
