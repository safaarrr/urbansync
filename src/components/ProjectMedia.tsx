"use client";
import { useRef } from "react";
import type { Project } from "@/data/site";

export default function ProjectMedia({ p }: { p: Project }) {
  const v = useRef<HTMLVideoElement>(null);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"
      onMouseEnter={() => v.current?.play()} onMouseLeave={() => v.current?.pause()}>
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      ) : (
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }} />
      )}
      {p.video && (
        <video ref={v} src={p.video} muted loop playsInline preload="none"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </div>
  );
}