import TextReveal from "@/components/TextReveal";
import WorkCollection from "@/components/work/WorkCollection";
import { projects } from "@/data/portfolio";
import { clientWork } from "@/data/clientWork";

export default function WorkPage() {
  return (
    <main className="px-5 pb-28 pt-32 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">All work</p>
        <TextReveal as="h1" text="Every collection." className="mt-5 text-5xl font-semibold leading-[1] tracking-tight md:text-8xl" />
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">
          {projects.length} collections from the portfolio and {clientWork.length} client designs, all in one place: social media, real estate, events, birthdays, book covers and client work.
        </p>
        <WorkCollection />
      </div>
    </main>
  );
}