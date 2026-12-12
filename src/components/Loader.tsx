"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { ease } from "@/lib/motion";
export default function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 2000); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-ink" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }}>
          <motion.div initial={{ scale: 0.6, rotate: -90, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 1.2, ease }}>
            <LogoMark className="h-28 w-auto" />
          </motion.div>
          <motion.div className="absolute bottom-0 left-0 h-1 grad-bg" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.8, ease: "easeInOut" }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
