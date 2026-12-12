"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/site";
import SplitText from "./ui/SplitText";
function Card({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  return (
    <motion.article ref={ref} className={`group ${i % 2 ? "md:mt-20" : ""}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
        <motion.div style={{ y, background: `linear-gradient(135deg, ${p.from}, ${p.to})` }} className="absolute -inset-10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2" />
        <span className="absolute bottom-4 left-6 font-display text-8xl font-extrabold text-white/25 transition group-hover:text-white/50">{p.name[0]}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold">{p.name}</h3>
      <p className="text-ink/60">{p.type}</p>
    </motion.article>
  );
}
export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="Selected work" /></h2>
      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">{projects.map((p, i) => <Card key={p.name} p={p} i={i} />)}</div>
    </section>
  );
}
