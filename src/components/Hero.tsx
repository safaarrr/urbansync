"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";
import { LogoMark } from "./Logo";
import Magnetic from "./ui/Magnetic";
import { TransitionLink } from "./PageTransition";
import { services } from "@/data/site";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { useIntroDone } from "@/lib/intro";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const desktop = useIsDesktop();
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const items = [...services, ...services];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-[1.3fr_1fr] md:gap-10">
        <motion.div style={desktop ? { y: textY } : undefined} className="order-2 md:order-1">
          <motion.p initial={{ opacity: 0, filter: "blur(10px)" }} animate={ready ? { opacity: 1, filter: "blur(0px)" } : undefined} transition={{ duration: 0.8 }} className="mb-4 text-base font-medium text-violet md:mb-5">Creative digital studio</motion.p>
          <h1 className="font-display text-[clamp(2.6rem,11vw,6.5rem)] font-extrabold leading-[0.98] tracking-tight">
            {["Brands", "that", "move", "people."].map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
                <motion.span className={`inline-block ${i === 2 ? "grad-text" : ""}`} initial={{ y: "115%" }} animate={ready ? { y: 0 } : undefined}
                  transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined} transition={{ delay: 0.6, duration: 0.9 }} className="mt-6 max-w-md text-base text-ink/75 md:mt-7 md:text-lg">
            Urban Sync designs and builds websites, apps, brands and video for businesses that want to be remembered.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap gap-3 md:mt-9 md:gap-4">
            <Magnetic><TransitionLink href="/#contact" label="Contact us" className="grad-bg inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-white shadow-lg shadow-rose/30 transition active:scale-95 md:px-7">Start a project</TransitionLink></Magnetic>
            <Magnetic><TransitionLink href="/#work" label="Our work" className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium transition hover:border-ink hover:bg-ink hover:text-cream md:px-7">See our work <ArrowDownRight size={18} /></TransitionLink></Magnetic>
          </motion.div>
        </motion.div>

        <motion.div style={desktop ? { rotate, y } : undefined} className="order-1 justify-self-center will-change-transform md:order-2">
          <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -120 }} animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined} transition={{ duration: 1.4, ease }}>
            <motion.div animate={desktop ? { y: [0, -16, 0] } : undefined} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <LogoMark className="w-36 sm:w-52 md:w-96" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative mt-12 overflow-hidden border-y border-ink/10 py-3 md:mt-16 md:py-4" aria-hidden>
        <div className="marquee flex w-max gap-10 font-display text-lg font-semibold text-ink/60 will-change-transform md:gap-12 md:text-xl">
          {items.map((s, i) => <span key={i} className="flex items-center gap-10 md:gap-12">{s.title}<span className="h-2 w-2 rounded-full bg-rose" /></span>)}
        </div>
      </div>
    </section>
  );
}