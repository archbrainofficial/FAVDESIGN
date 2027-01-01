import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";

// A blue curtain that wipes away on every route change (not on first load).
export default function PageCurtain() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setTick((t) => t + 1);
  }, [pathname]);

  if (!tick) return null;
  return (
    <motion.div
      key={tick}
      aria-hidden
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
      className="pointer-events-none fixed inset-0 z-[150] bg-gradient-to-b from-primary to-[#00004d]"
    />
  );
}