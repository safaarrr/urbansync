"use client";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
export default function SplitText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}
