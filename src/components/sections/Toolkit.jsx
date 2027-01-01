import { useState } from "react";
import { motion } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import ToolTile from "@/components/ToolTile";
import { toolkit } from "@/data/portfolio";

export default function Toolkit() {
  const [active, setActive] = useState(toolkit[0]);

  return (
    <section id="toolkit" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">Creative toolkit</p>
          <TextReveal as="h2" text="Skills & tools." className="mt-5 text-5xl font-semibold leading-[1] tracking-tight md:text-7xl" />
          <ul className="mt-12 flex flex-wrap gap-3">
            {toolkit.map((t, i) => (
              <li
                key={t.name}
                className="float-item"
                style={{ "--float-y": `${i % 2 ? -7 : 7}px`, animationDuration: `${4 + (i % 4)}s`, animationDelay: `${i * 0.2}s` }}
              >
                <button
                  onMouseEnter={() => setActive(t)}
                  onFocus={() => setActive(t)}
                  onClick={() => setActive(t)}
                  aria-pressed={active.name === t.name}
                  className={`rounded-2xl px-6 py-3.5 text-sm font-medium transition-all duration-300 md:text-base ${active.name === t.name ? "scale-105 bg-primary shadow-[0_10px_40px_-10px_rgba(10,28,255,0.9)]" : "bg-gradient-to-r from-[#00004d] to-[#0a1cff]/70 hover:scale-105"}`}
                >
                  {t.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <div aria-hidden className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/30 blur-3xl" />
          <motion.div key={active.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{active.tool ? "Tool" : "Skill"}</p>
            <h3 className="mt-4 text-3xl font-semibold">{active.name}</h3>
            <p className="mt-4 text-muted-foreground">{active.note}</p>
          </motion.div>
          <div className="relative mt-10 h-24">
            <ToolTile label="Ps" size={64} className="left-0 top-2" />
            <ToolTile label="Ai" size={52} delay={1} className="left-24 top-6" />
            <ToolTile label="Figma" size={56} delay={2} className="left-[10.5rem] top-2" />
          </div>
        </div>
      </div>
    </section>
  );
}