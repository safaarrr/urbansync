"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 20, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 180, damping: 20, mass: 0.5 });
  const [fine, setFine] = useState(false);
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setFine(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: MouseEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target as HTMLElement;
      const l = t.closest<HTMLElement>("[data-cursor]");
      if (l) { setLabel(l.dataset.cursor ?? ""); setMode("label"); }
      else if (t.closest("a, button")) setMode("link");
      else setMode("idle");
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); document.documentElement.classList.remove("has-cursor"); };
  }, [x, y]);

  if (!fine) return null;
  const size = mode === "label" ? 88 : mode === "link" ? 56 : 36;
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x, y }}>
        <motion.div className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-ink" animate={{ scale: mode === "label" ? 0 : 1 }} />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[199]" style={{ x: rx, y: ry }}>
        <motion.div
          className="absolute left-0 top-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-violet/60 text-sm font-medium text-white"
          animate={{
            width: size, height: size,
            backgroundColor: mode === "label" ? "rgba(127,91,181,0.95)" : mode === "link" ? "rgba(240,140,155,0.25)" : "rgba(127,91,181,0)",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}>
          {mode === "label" && label}
        </motion.div>
      </motion.div>
    </>
  );
}