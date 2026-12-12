"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
import SplitText from "./ui/SplitText";
import { useShutter } from "./PageTransition";
export default function Services() {
  const go = useShutter();
  return (
    <section id="services" className="bg-white/30 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="What we make" /></h2>
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {services.map((s, i) => (
            <motion.a href="/#contact" onClick={(e) => { e.preventDefault(); go("/#contact", "Contact"); }} key={s.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="group relative flex items-center gap-4 overflow-hidden px-2 py-6 md:gap-8 md:py-8">
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 grad-bg opacity-90 transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <s.icon className="relative z-10 shrink-0 text-violet transition group-hover:text-white" size={30} />
              <div className="relative z-10 flex-1">
                <h3 className="font-display text-2xl font-bold transition group-hover:translate-x-2 group-hover:text-white md:text-4xl">{s.title}</h3>
                <p className="mt-1 max-w-xl text-ink/70 transition group-hover:text-white/90">{s.text}</p>
              </div>
              <ArrowUpRight className="relative z-10 hidden shrink-0 transition duration-300 group-hover:rotate-12 group-hover:text-white sm:block" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
