"use client";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/site";
import SplitText from "./ui/SplitText";
import ProjectMedia from "./ProjectMedia";
import { TransitionLink } from "./PageTransition";

type M = { w: number; gap: number; pad: number; dist: number };

/* ---------- Desktop: pinned scroll, cards swing in 3D around the centre ---------- */
function DeskCard({ p, i, x, m }: { p: Project; i: number; x: MotionValue<number>; m: M }) {
  const d = useTransform(x, (v) => {
    const c = m.pad + i * (m.w + m.gap) + m.w / 2 + v;
    const half = window.innerWidth / 2;
    return Math.max(-1, Math.min(1, (c - half) / half));
  });
  const rotateY = useTransform(d, (v) => v * -28);
  const scale = useTransform(d, (v) => 1 - Math.abs(v) * 0.18);
  const y = useTransform(d, (v) => Math.abs(v) * 40);
  return (
    <motion.div style={{ rotateY, scale, y, width: m.w, transformPerspective: 1100 }} className="shrink-0 will-change-transform">
      <TransitionLink href={`/work/${p.slug}`} label={p.name} className="group block">
        <ProjectMedia p={p} />
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-3xl font-bold">{p.name}</h3>
          <span className="text-sm text-ink/55">{p.type}</span>
        </div>
      </TransitionLink>
    </motion.div>
  );
}

function Desktop() {
  const section = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<M>({ w: 560, gap: 48, pad: 120, dist: 0 });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * m.dist);
  const wordX = useTransform(scrollYProgress, [0, 1], ["8%", "-55%"]);

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const w = Math.min(vw * 0.36, 560), gap = 48, pad = (vw - w) / 2;
      const total = pad * 2 + projects.length * w + (projects.length - 1) * gap;
      setM({ w, gap, pad, dist: Math.max(0, total - vw) });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={section} className="relative hidden h-[320vh] md:block">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.p aria-hidden style={{ x: wordX }} className="outline-text pointer-events-none absolute left-0 top-[22%] whitespace-nowrap font-display text-[26vw] font-extrabold leading-none">Our work Our work</motion.p>
        <h2 className="relative px-[8vw] font-display text-6xl font-bold"><SplitText text="Selected work" /></h2>
        <motion.div style={{ x, gap: m.gap, paddingLeft: m.pad, paddingRight: m.pad }} className="relative mt-12 flex w-max items-center will-change-transform">
          {projects.map((p, i) => <DeskCard key={p.slug} p={p} i={i} x={x} m={m} />)}
        </motion.div>
        <motion.div style={{ scaleX: scrollYProgress }} className="absolute bottom-10 left-[8vw] h-1 w-[84vw] origin-left rounded-full grad-bg" />
      </div>
    </div>
  );
}

/* ---------- Mobile: swipe carousel + arrow buttons + rotary dial ---------- */
const MIN = -135, MAX = 135;

function Mobile() {
  const scroller = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const angle = useMotionValue(MIN);
  const cur = useRef(MIN);
  const last = useRef(0);
  const dragging = useRef(false);
  const [snap, setSnap] = useState(true);
  const [idx, setIdx] = useState(0);
  const n = projects.length;

  const onScroll = () => {
    const el = scroller.current!;
    const max = el.scrollWidth - el.clientWidth;
    const prog = max > 0 ? el.scrollLeft / max : 0;
    if (!dragging.current) { cur.current = MIN + prog * (MAX - MIN); angle.set(cur.current); }
    setIdx(Math.round(prog * (n - 1)));
  };
  const step = (dir: 1 | -1) => {
    const el = scroller.current!;
    el.scrollBy({ left: dir * (el.clientWidth * 0.78 + 16), behavior: "smooth" });
  };
  const pointerAngle = (e: React.PointerEvent) => {
    const r = knob.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  const down = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true; setSnap(false); last.current = pointerAngle(e);
  };
  const move = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const a = pointerAngle(e);
    let d = a - last.current;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    last.current = a;
    cur.current = Math.max(MIN, Math.min(MAX, cur.current + d));
    angle.set(cur.current);
    const el = scroller.current!;
    el.scrollLeft = ((cur.current - MIN) / (MAX - MIN)) * (el.scrollWidth - el.clientWidth);
  };
  const up = () => { dragging.current = false; setSnap(true); };

  return (
    <div className="py-20 md:hidden">
      <h2 className="px-6 font-display text-4xl font-bold"><SplitText text="Selected work" /></h2>
      <p className="mt-2 px-6 text-sm text-ink/60">Swipe, tap the arrows or turn the dial</p>

      <div ref={scroller} onScroll={onScroll}
        className={`no-scrollbar mt-8 flex scroll-pl-6 gap-4 overflow-x-auto overscroll-x-contain px-6 pb-2 ${snap ? "snap-x snap-mandatory" : ""}`}>
        {projects.map((p) => (
          <TransitionLink key={p.slug} href={`/work/${p.slug}`} label={p.name} className="group block w-[78vw] shrink-0 snap-start">
            <ProjectMedia p={p} />
            <h3 className="mt-4 font-display text-2xl font-bold">{p.name}</h3>
            <p className="text-ink/60">{p.type}</p>
          </TransitionLink>
        ))}
        <span className="w-2 shrink-0" aria-hidden />
      </div>

      <div className="mt-6 flex items-center justify-center gap-5">
        <button aria-label="Previous project" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white/60 transition active:scale-90"><ChevronLeft /></button>

        <div className="relative grid h-32 w-32 place-items-center">
          {projects.map((_, k) => (
            <span key={k} aria-hidden className={`pointer-events-none absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full transition-colors ${k === idx ? "bg-violet" : "bg-ink/20"}`}
              style={{ transform: `rotate(${MIN + (k / (n - 1)) * (MAX - MIN)}deg) translateY(-58px)` }} />
          ))}
          <div ref={knob} role="slider" aria-label="Browse projects" aria-valuemin={1} aria-valuemax={n} aria-valuenow={idx + 1} tabIndex={0}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
            className="relative h-24 w-24 touch-none select-none rounded-full bg-gradient-to-br from-white to-haze shadow-[0_10px_28px_rgba(127,91,181,.28)]">
            <motion.div style={{ rotate: angle }} className="absolute inset-2.5 rounded-full bg-ink will-change-transform">
              <span className="absolute left-1/2 top-2 h-4 w-1 -translate-x-1/2 rounded-full bg-peach" />
            </motion.div>
          </div>
        </div>

        <button aria-label="Next project" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-white/60 transition active:scale-90"><ChevronRight /></button>
      </div>
      <p className="mt-3 text-center font-display text-lg font-bold">{projects[idx].name}</p>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="work">
      <Mobile />
      <Desktop />
    </section>
  );
}
