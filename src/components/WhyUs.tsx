"use client";
import { motion } from "framer-motion";
import { reasons } from "@/data/site";
import SplitText from "./ui/SplitText";
export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-cream">
      <motion.div aria-hidden className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-violet/40 blur-3xl" animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 9, repeat: Infinity }} />
      <div className="relative mx-auto max-w-6xl px-6">
        <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="Why teams choose Urban Sync" /></h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2">
          {reasons.map((r) => (
            <motion.div key={r.title} whileHover={{ backgroundColor: "rgba(127,91,181,0.35)" }} className="bg-ink p-8 transition-colors md:p-10">
              <h3 className="font-display text-2xl font-bold">{r.title}</h3>
              <p className="mt-3 text-cream/70">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
