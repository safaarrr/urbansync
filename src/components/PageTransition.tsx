"use client";
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const Ctx = createContext<(href: string, label?: string) => void>(() => {});
export const useShutter = () => useContext(Ctx);

const NAMES: Record<string, string> = { top: "Home", about: "About us", services: "Our services", work: "Our work", process: "How we work", contact: "Contact us" };

function jump(hash: string) {
  const el = hash ? document.getElementById(hash) : null;
  const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const [run, setRun] = useState({ n: 0, on: false, label: "" });

  const go = (href: string, text?: string) => {
    if (busy.current) return;
    const [rawPath, hash = ""] = href.split("#");
    const path = rawPath || pathname;
    const same = path === pathname;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { if (same) jump(hash); else { pending.current = hash; router.push(path); } return; }

    busy.current = true;
    setRun((r) => ({ n: r.n + 1, on: true, label: text || NAMES[hash || "top"] || "" }));
    setTimeout(() => {
      if (same) jump(hash);
      else { pending.current = hash; router.push(path); }
    }, 480);
    setTimeout(() => { setRun((r) => ({ ...r, on: false })); busy.current = false; }, 1500);
  };

  useEffect(() => {
    if (pending.current === null) return;
    const h = pending.current;
    pending.current = null;
    requestAnimationFrame(() => jump(h));
  }, [pathname]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <div key={"b" + run.n} className={`pt2${run.on ? " go" : ""}`} aria-hidden="true" />
      <div key={"a" + run.n} className={`pt${run.on ? " go" : ""}`} aria-hidden="true"><span className="ptl">{run.label}</span></div>
    </Ctx.Provider>
  );
}

export function TransitionLink({
  href, label, children, ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string; label?: string }) {
  const go = useShutter();
  return (
    <Link href={href} {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href, label);
      }}>
      {children}
    </Link>
  );
}