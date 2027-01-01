import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portrait } from "@/data/portfolio";
import ToolTile from "@/components/ToolTile";

export default function Portrait({ className = "" }) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const imgX = useTransform(sx, [-0.5, 0.5], [-12, 12]);

  const move = (e) => {
    const b = ref.current.getBoundingClientRect();
    px.set((e.clientX - b.left) / b.width - 0.5);
    py.set((e.clientY - b.top) / b.height - 0.5);
  };
  const leave = () => { px.set(0); py.set(0); };

  return (
    <div className={`relative ${className}`} style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        initial={{ opacity: 0, y: 60, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        className="glow-border relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-primary"
      >
        <motion.img
          src={portrait}
          alt="Portrait of Favour Edemidiong"
          style={{ x: imgX }}
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          loading="eager"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000217]/50 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-5 text-xs font-medium uppercase tracking-[0.25em] text-white/90">Favour Edemidiong</span>
      </motion.div>
      <ToolTile label="Ps" size={76} className="-left-6 top-10 md:-left-12" />
      <ToolTile label="Ai" size={58} delay={1.2} className="-right-3 bottom-24 md:-right-8" />
      <ToolTile label="Figma" size={62} delay={0.6} className="-right-2 top-6 md:-right-6" />
    </div>
  );
}