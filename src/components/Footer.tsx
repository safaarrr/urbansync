import { nav } from "@/data/site";
import { Wordmark } from "./Logo";
import { TransitionLink } from "./PageTransition";

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-[2.5rem] bg-ink text-cream md:mt-24 md:rounded-t-[4rem]">
      <span aria-hidden className="absolute inset-x-10 top-0 h-1 rounded-full grad-bg md:inset-x-24" />
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 pt-14 md:flex-row md:pt-20">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-cream/60">Websites, apps, brands and video that move people.</p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {nav.map((n) => (
            <TransitionLink key={n.href} href={n.href} label={n.label} className="text-cream/80 transition hover:text-peach">{n.label}</TransitionLink>
          ))}
        </nav>
      </div>
      <p aria-hidden className="grad-text mt-10 select-none whitespace-nowrap pb-4 text-center font-display text-[16vw] font-extrabold leading-[0.95]">urban sync</p>
      <p className="border-t border-white/10 py-5 text-center text-xs text-cream/60">© {new Date().getFullYear()} Urban Sync. All rights reserved.</p>
    </footer>
  );
}
