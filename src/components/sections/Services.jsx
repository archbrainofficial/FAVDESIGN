import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Palette, Share2 } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import { services } from "@/data/portfolio";

const icons = [Palette, Share2, GraduationCap];

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1300px]">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">Services</p>
        <TextReveal as="h2" text="How I can help your brand." className="mt-5 max-w-4xl text-5xl font-semibold leading-[1] tracking-tight md:text-8xl" />
        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10 }}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#00004d]/70 to-[#000217] p-8 transition-shadow duration-500 hover:glow-border"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/30 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-40" />
                <div className="relative flex items-start justify-between">
                  <span className="text-sm tabular-nums text-white/40">0{i + 1}</span>
                  <motion.span whileHover={{ rotate: 12, scale: 1.1 }} className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary"><Icon className="h-6 w-6" /></motion.span>
                </div>
                <div className="relative">
                  <h3 className="text-3xl font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-4 text-muted-foreground">{s.text}</p>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    Start a project <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}