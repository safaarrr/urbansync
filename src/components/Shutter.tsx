"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.76, 0, 0.24, 1] as const;
const STRIPS = 5;

export default function Shutter({ children, label, tone = "bg-ink" }: { children: ReactNode; label: string; tone?: string }) {
  const vp = { once: true, margin: "0px 0px -20% 0px" };
  return (
    <div className="relative">
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-30 flex overflow-hidden" style={{ height: "min(100%, 100svh)" }}>
        {Array.from({ length: STRIPS }).map((_, i) => (
          <motion.div key={i} className={`relative h-full flex-1 will-change-transform ${tone}`} style={{ originY: 0, marginRight: -1 }}
            initial={{ scaleY: 1 }} whileInView={{ scaleY: 0 }} viewport={vp}
            transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.07 }}>
            <span className="absolute inset-x-0 bottom-0 h-1 grad-bg" />
          </motion.div>
        ))}
        <motion.div className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 0, y: -70 }} viewport={vp} transition={{ duration: 0.5, ease, delay: 0.05 }}>
          <span className="font-display text-5xl font-extrabold text-cream md:text-8xl">{label}</span>
        </motion.div>
      </div>
    </div>
  );
}
