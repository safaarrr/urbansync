"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";
export default function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease, delay }}>{children}</motion.div>
  );
}
