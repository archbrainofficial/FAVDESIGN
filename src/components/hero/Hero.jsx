import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HeroLetters from "@/components/hero/HeroLetters";
import Portrait from "@/components/hero/Portrait";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1];

export default function Hero({ ready = true }) {
  const [show, setShow] = useState(false);

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden px-5 pb-20 pt-24 md:px-10">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(10,28,255,0.38),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(0,0,90,0.8),transparent_60%)]" />
      <div className="mx-auto max-w-[1500px]">
        <HeroLetters active={ready} text={profile.first} onSettle={() => setShow(true)} />

        <div className="mt-6 grid items-center gap-12 md:mt-10 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            initial={false}
            animate={show ? "in" : "out"}
            variants={{ in: { transition: { staggerChildren: 0.12 } }, out: {} }}
          >
            {[
              <p key="t" className="text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground/70">
                Edemidiong · {profile.location}
              </p>,
              <h2 key="h" className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] md:text-5xl">
                {profile.title}
              </h2>,
              <p key="p" className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {profile.intro}
              </p>,
            ].map((node, i) => (
              <motion.div key={i} variants={{ out: { opacity: 0, y: 30 }, in: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}>
                {node}
              </motion.div>
            ))}

            <motion.div
              variants={{ out: { opacity: 0, y: 30 }, in: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Link to="/work" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(10,28,255,0.9)] transition hover:bg-[#2b3dff]">
                  Explore My Work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <a href="#contact" className="group relative inline-flex items-center gap-2 px-3 py-4 text-sm font-semibold">
                Let's Collaborate
                <span className="absolute bottom-3 left-3 right-3 h-px origin-left bg-white/60 transition-transform duration-500 group-hover:scale-x-0" />
              </a>
            </motion.div>

            <motion.ul
              variants={{ out: { opacity: 0 }, in: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {profile.disciplines.map((d, i) => (
                <motion.li
                  key={d}
                  variants={{ out: { opacity: 0, y: 16 }, in: { opacity: 1, y: [0, -4, 0] } }}
                  className="rounded-xl bg-gradient-to-r from-[#00004d] to-primary px-5 py-2.5 text-sm font-medium"
                >
                  {d}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <Portrait className="mx-auto w-full max-w-sm lg:max-w-md" />
        </div>
      </div>
    </section>
  );
}