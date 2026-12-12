import { projects } from "@/data/site";
import SplitText from "./ui/SplitText";
import OrbitRing from "./OrbitRing";

const tiles: [string, string][] = projects.map((p) => [p.name, p.type]);

export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <h2 className="font-display text-4xl font-bold md:text-6xl"><SplitText text="Recent work" /></h2>
      <p className="mt-3 max-w-md text-ink/70">Drag the ring to spin it, or tap any work to bring it to the front.</p>
      <div className="mt-10"><OrbitRing tiles={tiles} /></div>
      <ul className="sr-only">{projects.map((p) => <li key={p.name}>{p.name}: {p.type}</li>)}</ul>
    </section>
  );
}