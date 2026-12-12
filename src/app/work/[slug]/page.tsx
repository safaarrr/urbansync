import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/site";
import ProjectMedia from "@/components/ProjectMedia";
import { TransitionLink } from "@/components/PageTransition";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <TransitionLink href="/" className="inline-flex items-center gap-2 text-sm font-medium hover:text-violet">
        <ArrowLeft size={16} /> Back to home
      </TransitionLink>
      <h1 className="mt-10 font-display text-5xl font-extrabold md:text-8xl">{p.name}</h1>
      <p className="mt-3 text-lg text-ink/60">{p.type}</p>
      <div className="group mt-12"><ProjectMedia p={p} /></div>
      <p className="mt-12 max-w-xl text-lg text-ink/80">Add the project story here: the brief, what we built and the result.</p>
    </main>
  );
}