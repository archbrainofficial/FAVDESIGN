import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import Counter from "@/components/Counter";
import ToolTile from "@/components/ToolTile";
import AboutBelief from "@/components/sections/AboutBelief";
import { portrait, profile, stats } from "@/data/portfolio";

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1300px]">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">About me</p>
        <TextReveal as="h2" by="words" className="mt-6 max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl" text="Hi, I'm Favour. I craft visual stories through innovative designs." />

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div ref={ref} className="relative mx-auto w-full max-w-md self-start lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-primary glow-border">
              <motion.img src={portrait} alt="Favour Edemidiong smiling calmly at the camera in a black and white portrait" loading="lazy" style={{ y }} className="absolute inset-0 h-[110%] w-full -translate-y-[5%] object-cover object-top" />
            </div>
            <ToolTile label="Ai" size={64} className="-right-4 top-8 md:-right-10" delay={0.6} />
            <ToolTile label="Ps" size={80} className="-left-4 bottom-16 md:-left-10" />
            <ToolTile label="Figma" size={58} delay={1.2} className="-right-5 bottom-8 md:-right-10" />
          </div>

          <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {profile.bio.map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.8, delay: i * 0.08 }}>{p}</motion.p>
            ))}
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-white">{profile.managed}</motion.p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.map((s) => (
                <div key={s.label} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="text-5xl font-semibold text-white md:text-6xl"><Counter value={s.value} suffix={s.suffix} /></div>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AboutBelief />
      </div>
    </section>
  );
}