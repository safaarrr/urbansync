"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";
import { LogoMark } from "./Logo";
import { TransitionLink } from "./PageTransition";
import Magnetic from "./ui/Magnetic";
import { services } from "@/data/site";
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const items = [...services, ...services];
  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28">
      <motion.div aria-hidden className="absolute -left-32 top-10 hidden h-96 w-96 transform-gpu rounded-full bg-violet/30 blur-3xl will-change-transform md:block" animate={{ x: [0, 80, 0], y: [0, 50, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="absolute -right-24 bottom-24 hidden h-[28rem] w-[28rem] transform-gpu rounded-full bg-peach/50 blur-3xl will-change-transform md:block" animate={{ x: [0, -70, 0], y: [0, -40, 0] }} transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="absolute left-1/2 top-1/3 h-72 w-72 rounded-full bg-rose/30 blur-3xl" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 10, repeat: Infinity }} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.3fr_1fr]">
        <motion.div style={{ y: textY }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="mb-5 text-base font-medium text-violet">Creative digital studio</motion.p>
          <h1 className="font-display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight">
            {["Brands", "that", "move", "people."].map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
                <motion.span className={`inline-block ${i === 2 ? "grad-text" : ""}`} initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 2.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 0.8 }} className="mt-7 max-w-md text-lg text-ink/75">
            Urban Sync designs and builds websites, apps, brands and video for businesses that want to be remembered.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }} className="mt-9 flex flex-wrap gap-4">
            <Magnetic><TransitionLink href="/#contact" label="Contact" className="grad-bg inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium text-white shadow-lg shadow-rose/30 transition active:scale-95">Start a project</TransitionLink></Magnetic>
            <Magnetic><TransitionLink href="/#work" label="Work" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 font-medium transition hover:border-ink hover:bg-ink hover:text-cream">See our work <ArrowDownRight size={18} /></TransitionLink></Magnetic>
          </motion.div>
        </motion.div>
        <motion.div style={{ rotate, y }} className="order-first justify-self-center md:order-none">
          <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <LogoMark className="w-40 drop-shadow-2xl sm:w-56 md:w-96" />
          </motion.div>
        </motion.div>
      </div>
      <div className="relative mt-16 overflow-hidden border-y border-ink/10 py-4" aria-hidden>
        <div className="marquee flex w-max gap-12 font-display text-xl font-semibold text-ink/60">
          {items.map((s, i) => <span key={i} className="flex items-center gap-12">{s.title}<span className="h-2 w-2 rounded-full bg-rose" /></span>)}
        </div>
      </div>
    </section>
  );
}
