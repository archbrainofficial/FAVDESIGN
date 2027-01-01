import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/work/ProjectCard";
import { categories, projects } from "@/data/portfolio";

export default function WorkGrid({ limit }) {
  const [cat, setCat] = useState("All");
  const list = useMemo(() => {
    const base = cat === "All" ? projects : projects.filter((p) => p.category === cat);
    return limit ? base.slice(0, limit) : base;
  }, [cat, limit]);

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className="relative rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-white/40"
          >
            {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-primary" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </AnimatePresence>
      </ul>
    </>
  );
}