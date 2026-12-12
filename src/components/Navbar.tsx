"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { nav } from "@/data/site";
import { Wordmark } from "./Logo";
import { ease } from "@/lib/motion";
export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setHidden(y > 160 && y > (scrollY.getPrevious() ?? 0)));
  return (
    <>
      <motion.header className="fixed inset-x-0 top-0 z-50" animate={{ y: hidden && !open ? "-110%" : 0 }} transition={{ duration: 0.45, ease }}>
        <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full border border-white/60 bg-cream/70 px-5 py-3 backdrop-blur-xl">
          <a href="#top" aria-label="Urban Sync home"><Wordmark /></a>
          <nav className="hidden gap-7 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="group relative text-sm font-medium">
                {n.label}<span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-violet transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-ink px-5 py-2 text-sm font-medium text-cream transition hover:bg-violet md:block">Start a project</a>
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        <motion.div style={{ scaleX: progress }} className="mx-auto mt-1 h-0.5 max-w-6xl origin-left grad-bg" />
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-cream px-8" initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(150% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }} transition={{ duration: 0.7, ease }}>
            {nav.map((n, i) => (
              <motion.a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display text-5xl font-bold" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.07 }}>{n.label}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
