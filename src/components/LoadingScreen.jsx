import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 300 : 1900;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(onDone, 250));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#000217]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative text-6xl font-extrabold tracking-tight md:text-8xl">
        <span className="text-white/10">FD</span>
        <span className="absolute inset-0 overflow-hidden text-primary" style={{ clipPath: `inset(${100 - n}% 0 0 0)` }}>FD</span>
      </div>
      <p className="mt-6 text-xs font-medium uppercase tracking-[0.4em] text-white/60">Favour's Design</p>
      <div className="mt-8 h-px w-48 bg-white/15">
        <div className="h-full bg-primary" style={{ width: `${n}%` }} />
      </div>
      <p className="mt-3 text-xs tabular-nums text-white/50">{n}</p>
    </motion.div>
  );
}