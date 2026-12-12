"use client";
import { createContext, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { motion, useAnimation } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { LogoMark } from "./Logo";

const ease = [0.76, 0, 0.24, 1] as const;
const Ctx = createContext<(href: string, label?: string) => void>(() => {});

export const useShutter = () => useContext(Ctx);

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useAnimation();
  const busy = useRef(false);
  const pendingHash = useRef<string | null>(null);

  const go = async (href: string, _label?: string) => {
    if (busy.current) return;
    const [pathPart, hashPart] = href.split("#");
    const targetPath = pathPart || pathname;
    if (targetPath === pathname) {
      if (hashPart) document.getElementById(hashPart)?.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    busy.current = true;
    pendingHash.current = hashPart || null;
    await curtain.start({ y: "0%", transition: { duration: 0.6, ease } });
    router.push(targetPath + (hashPart ? `#${hashPart}` : ""));
  };

  useEffect(() => {
    if (!busy.current) return;
    (async () => {
      window.scrollTo(0, 0);
      if (pendingHash.current) {
        const hash = pendingHash.current;
        pendingHash.current = null;
        requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" })));
      }
      await curtain.start({ y: "-100%", transition: { duration: 0.7, ease, delay: 0.15 } });
      curtain.set({ y: "100%" });
      busy.current = false;
    })();
  }, [pathname, curtain]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <motion.div aria-hidden initial={{ y: "100%" }} animate={curtain}
        className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-ink">
        <LogoMark className="h-20 w-auto" />
      </motion.div>
    </Ctx.Provider>
  );
}

export function TransitionLink({ href, children, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const go = useContext(Ctx);
  return (
    <Link href={href} {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}>
      {children}
    </Link>
  );
}