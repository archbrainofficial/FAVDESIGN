import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import TextReveal from "@/components/TextReveal";
import CaseNotes from "@/components/case/CaseNotes";
import { projects } from "@/data/portfolio";

export default function CaseStudy({ project }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  const meta = [
    ["Brand", project.brand],
    ["Category", project.category],
    ["Year", project.year || "To be added"],
    ["Role", project.role],
    ["Tools", project.tools.join(", ")],
  ];

  return (
    <article className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-[1300px]">
        <Link to="/work" className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> All work</Link>
        <p className="mt-10 text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground/60">Case study · {String(idx + 1).padStart(2, "0")} / {projects.length}</p>
        <TextReveal as="h1" text={project.title} className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl" />
        {project.tagline && <p className="mt-6 text-xl text-muted-foreground">{project.tagline}</p>}

        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-white/10 py-8 md:grid-cols-5">
          {meta.map(([k, v]) => (
            <div key={k}><dt className="text-xs uppercase tracking-[0.25em] text-white/50">{k}</dt><dd className="mt-2 text-sm md:text-base">{v}</dd></div>
          ))}
        </dl>

        <motion.div ref={ref} initial={{ clipPath: "inset(12% 8% 12% 8% round 2rem)", opacity: 0 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} className="relative mx-auto mt-14 aspect-square w-full max-w-4xl overflow-hidden bg-[#00004d] glow-border">
          <motion.img src={project.image} alt={`${project.title}: full collection of designs by Favour Edemidiong`} style={{ y }} className="h-[112%] w-full object-cover" />
          <Dialog>
            <DialogTrigger asChild>
              <button aria-label="View full size" className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary"><Expand className="h-5 w-5" /></button>
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] border-white/10 bg-[#000217] p-2 sm:max-w-4xl">
              <DialogTitle className="sr-only">{project.title}</DialogTitle>
              <img src={project.image} alt={project.title} className="max-h-[85vh] w-full rounded-xl object-contain" />
            </DialogContent>
          </Dialog>
        </motion.div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-3xl font-semibold md:text-4xl">Introduction</h2>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.length ? project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold">{l.label} <ArrowUpRight className="h-4 w-4" /></a>
              )) : <span className="rounded-full border border-dashed border-white/25 px-6 py-3 text-sm text-white/60">Live project link: to be added</span>}
            </div>
          </div>
        </div>

        <CaseNotes />

        <Link to="/work/$slug" params={{ slug: next.slug }} className="group mt-24 block border-t border-white/10 pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Next project</p>
          <p className="mt-4 flex items-center justify-between gap-6 text-3xl font-semibold md:text-6xl">{next.title}<ArrowUpRight className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-45 md:h-16 md:w-16" /></p>
        </Link>
      </div>
    </article>
  );
}