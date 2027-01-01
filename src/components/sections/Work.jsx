import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import WorkGrid from "@/components/work/WorkGrid";
import { projects } from "@/data/portfolio";

export default function Work() {
  return (
    <section id="work" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">Selected work</p>
            <TextReveal as="h2" text="Designs that perform." className="mt-5 text-5xl font-semibold leading-[1] tracking-tight md:text-8xl" />
          </div>
          <p className="max-w-sm text-muted-foreground">{projects.length} collections from the portfolio: social media, real estate, events, birthdays and book covers.</p>
        </div>

        <WorkGrid limit={6} />

        <Link to="/work" className="group mt-16 inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-white/50">
          View all work
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}