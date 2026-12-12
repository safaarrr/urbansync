"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/site";
import SplitText from "./ui/SplitText";
import ProjectMedia from "./ProjectMedia";
import { TransitionLink } from "./PageTransition";

export default function Portfolio() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * dist);

  useEffect(() => {
    const measure = () => { if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth)); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="work">
      {/* Mobile: stacked */}
      <div className="mx-auto max-w-6xl px-6 py-24 md:hidden">
        <h2 className="font-display text-4xl font-bold"><SplitText text="Selected work" /></h2>
        <div className="mt-10 space-y-12">
          {projects.map((p) => (
            <TransitionLink key={p.slug} href={`/work/${p.slug}`} className="group block">
              <ProjectMedia p={p} />
              <h3 className="mt-4 font-display text-2xl font-bold">{p.name}</h3>
              <p className="text-ink/60">{p.type}</p>
            </TransitionLink>
          ))}
        </div>
      </div>
      {/* Desktop: pinned horizontal scroll */}
      <div ref={section} className="relative hidden h-[300vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <h2 className="px-[8vw] font-display text-6xl font-bold"><SplitText text="Selected work" /></h2>
          <motion.div ref={track} style={{ x }} className="mt-12 flex w-max gap-10 px-[8vw]">
            {projects.map((p) => (
              <TransitionLink key={p.slug} href={`/work/${p.slug}`} data-cursor="View" className="group block w-[42vw] max-w-[640px] shrink-0">
                <ProjectMedia p={p} />
                <h3 className="mt-5 font-display text-3xl font-bold">{p.name}</h3>
                <p className="text-ink/60">{p.type}</p>
              </TransitionLink>
            ))}
          </motion.div>
          <motion.div style={{ scaleX: scrollYProgress }} className="absolute bottom-10 left-[8vw] h-1 w-[84vw] origin-left rounded-full grad-bg" />
        </div>
      </div>
    </section>
  );
}