import SplitText from "./ui/SplitText";
import FadeUp from "./ui/FadeUp";
import Counter from "./ui/Counter";
import { stats } from "@/data/site";
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl"><SplitText text="Two shapes, one flow. That is how we work." /></h2>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <FadeUp><p className="text-lg leading-relaxed text-ink/80">Urban Sync is a creative studio that joins design, development and video in one team. Our logo is two shapes that fit together, and so does our work: strategy meets craft, and code meets story.</p></FadeUp>
        <FadeUp delay={0.1}><p className="text-lg leading-relaxed text-ink/80">We work with growing businesses that want more than a template. You get a small senior team, honest timelines and results you can measure.</p></FadeUp>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-4 border-t border-ink/10 pt-10">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="grad-text font-display text-4xl font-extrabold md:text-6xl"><Counter to={s.value} suffix={s.suffix} /></div>
            <div className="mt-1 text-sm text-ink/70">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
