"use client";
import { useEffect, useRef } from "react";
import { mountOrbit } from "@/lib/orbit";

export default function OrbitRing({ tiles }: { tiles: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return mountOrbit(ref.current, tiles);
  }, [tiles]);
  return <div ref={ref} className="orbit-container" data-draggable aria-hidden="true" />;
}