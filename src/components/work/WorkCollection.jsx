import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "@/components/work/ProjectCard";
import ClientCard from "@/components/work/ClientCard";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { categories, projects } from "@/data/portfolio";
import { clientWork } from "@/data/clientWork";

const CLIENT = "Client Work";
const filters = [...categories, CLIENT];

export default function WorkCollection() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const [touchX, setTouchX] = useState(null);

  const items = useMemo(() => {
    const all = [
      ...projects.map((p) => ({ kind: "project", key: p.slug, project: p })),
      ...clientWork.map((w) => ({ kind: "client", key: `cw-${w.id}`, work: w })),
    ];
    if (cat === "All") return all;
    if (cat === CLIENT) return all.filter((i) => i.kind === "client");
    return all.filter((i) => i.kind === "project" && i.project.category === cat);
  }, [cat]);

  const openIndex = open ? clientWork.findIndex((w) => w.id === open.id) : -1;
  const step = (d) => {
    if (openIndex < 0) return;
    setOpen(clientWork[(openIndex + d + clientWork.length) % clientWork.length]);
  };

  useEffect(() => {
    if (openIndex < 0) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div role="tablist" aria-label="Filter work" className="mt-12 flex flex-wrap gap-2">
        {filters.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className="relative rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-white/40"
          >
            {cat === c && <motion.span layoutId="work-cat-pill" className="absolute inset-0 rounded-full bg-primary" />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) =>
            item.kind === "project" ? (
              <ProjectCard key={item.key} project={item.project} index={i} />
            ) : (
              <ClientCard key={item.key} work={item.work} index={i} onOpen={() => setOpen(item.work)} />
            )
          )}
        </AnimatePresence>
      </ul>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-[95vw] border-white/10 bg-[#000217] p-2 sm:max-w-5xl">
          <DialogTitle className="sr-only">Client design {open ? open.id : ""}</DialogTitle>
          {open && (
            <div
              className="relative"
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX === null) return;
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
                setTouchX(null);
              }}
            >
              <Image
                src={open.image}
                alt={`Client design ${open.id} full size`}
                fittingType="fit"
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
              <button
                onClick={() => step(-1)}
                aria-label="Previous design"
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#000217]/70 text-white backdrop-blur transition hover:bg-primary"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() => step(1)}
                aria-label="Next design"
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#000217]/70 text-white backdrop-blur transition hover:bg-primary"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              <p className="mt-2 text-center text-xs tabular-nums text-white/50">
                {openIndex + 1} / {clientWork.length}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}