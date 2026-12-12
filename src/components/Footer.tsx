import { nav } from "@/data/site";
import { Wordmark } from "./Logo";
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-gradient-to-b from-cream to-haze pt-16">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row">
        <Wordmark />
        <nav className="flex flex-wrap gap-6 text-sm">{nav.map((n) => <a key={n.href} href={n.href} className="hover:text-violet">{n.label}</a>)}</nav>
      </div>
      <p aria-hidden className="grad-text mt-10 select-none whitespace-nowrap pb-4 text-center font-display text-[16vw] font-extrabold leading-[0.95]">urban sync</p>
      <p className="bg-ink py-4 text-center text-xs text-cream/70">© {new Date().getFullYear()} Urban Sync. All rights reserved.</p>
    </footer>
  );
}
