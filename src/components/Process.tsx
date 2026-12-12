"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { process } from "@/data/site";
import SplitText from "./ui/SplitText";
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  return (
    <section id="process" className="bg-white/30 py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="How a project flows" /></h2>
        <div ref={ref} className="relative mt-16 pl-10 md:pl-16">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-ink/10 md:left-5" />
          <motion.div style={{ scaleY: h }} className="absolute left-3 top-0 h-full w-px origin-top bg-violet md:left-5" />
          {process.map((s, i) => (
            <motion.div key={s.title} className="relative pb-14 last:pb-0" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}>
              <span className="absolute -left-[2.15rem] top-2 grid h-5 w-5 place-items-center rounded-full bg-violet text-[10px] font-bold text-white md:-left-[3.4rem]">{i + 1}</span>
              <h3 className="font-display text-3xl font-bold">{s.title}</h3>
              <p className="mt-2 max-w-lg text-ink/75">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
