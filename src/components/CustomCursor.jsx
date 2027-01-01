import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const rx = useSpring(x, { stiffness: 420, damping: 34 });
  const ry = useSpring(y, { stiffness: 420, damping: 34 });
  const gx = useSpring(x, { stiffness: 70, damping: 20 });
  const gy = useSpring(y, { stiffness: 70, damping: 20 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    setOn(true);
    document.body.classList.add("custom-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!e.target.closest?.("a,button,input,select,textarea,[data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("custom-cursor");
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <>
      <motion.div aria-hidden style={{ x: gx, y: gy }} className="pointer-events-none fixed left-0 top-0 z-[5] -ml-[250px] -mt-[250px] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(40,60,255,0.22),transparent_65%)]" />
      <motion.div
        aria-hidden
        style={{ x: rx, y: ry }}
        className="pointer-events-none fixed left-0 top-0 z-[100]"
      >
        <motion.div
          animate={{ scale: hover ? 2.6 : 1, opacity: hover ? 0.9 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="-ml-2.5 -mt-2.5 h-5 w-5 rounded-full border border-white bg-white/10 mix-blend-difference"
        />
      </motion.div>
    </>
  );
}