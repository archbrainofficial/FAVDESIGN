import { motion } from "framer-motion";
import { Figma } from "lucide-react";

const styles = {
  Ps: { bg: "linear-gradient(145deg,#2b3a6b,#0b1233)", fg: "#31a8ff", ring: "#4a5f9e" },
  Ai: { bg: "linear-gradient(145deg,#5a3a2e,#2a1710)", fg: "#ff9a1f", ring: "#7a5645" },
  Figma: { bg: "linear-gradient(145deg,#2f2f38,#121216)", fg: "#ffffff", ring: "#5b5b66" },
};

export default function ToolTile({ label = "Ps", size = 72, delay = 0, className = "" }) {
  const s = styles[label];
  return (
    <motion.div
      aria-hidden
      className={`absolute ${className}`}
      animate={{ y: [0, -12, 0], rotate: [-8, 6, -8], rotateY: [-14, 14, -14] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ width: size, height: size, perspective: 400 }}
    >
      <div
        className="flex h-full w-full items-center justify-center rounded-[26%] font-bold shadow-2xl"
        style={{ background: s.bg, color: s.fg, fontSize: size * 0.46, border: `2px solid ${s.ring}`, boxShadow: "0 18px 40px -10px rgba(0,0,0,0.7), inset 0 2px 6px rgba(255,255,255,0.18)" }}
      >
        {label === "Figma" ? <Figma style={{ width: size * 0.5, height: size * 0.5 }} /> : label}
      </div>
    </motion.div>
  );
}