import { useEffect, useState } from "react";

let done = false;
let played = false;
const subs = new Set<() => void>();

export const introPlayed = () => played;
export function markIntroStarted() { played = true; }
export function markIntroDone() { done = true; subs.forEach((f) => f()); }

/** true once the intro has finished (or immediately if it already played). */
export function useIntroDone() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (done) { setReady(true); return; }
    const f = () => setReady(true);
    subs.add(f);
    return () => { subs.delete(f); };
  }, []);
  return ready;
}