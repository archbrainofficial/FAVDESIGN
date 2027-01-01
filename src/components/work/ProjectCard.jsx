import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const px = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotY = useTransform(px, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(py, [-0.5, 0.5], [7, -7]);
  const imgX = useTransform(px, [-0.5, 0.5], [14, -14]);
  const imgY = useTransform(py, [-0.5, 0.5], [14, -14]);

  const move = (e) => {
    if (e.pointerType === "touch") return;
    const b = ref.current.getBoundingClientRect();
    px.set((e.clientX - b.left) / b.width - 0.5);
    py.set((e.clientY - b.top) / b.height - 0.5);
  };
  const leave = () => { px.set(0); py.set(0); };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={index % 3 === 1 ? "lg:mt-14" : ""}
      style={{ perspective: 1100 }}
    >
      <Link to="/work/$slug" params={{ slug: project.slug }} aria-label={`View project: ${project.title}`} data-cursor className="group block">
        <motion.div
          ref={ref}
          onPointerMove={move}
          onPointerLeave={leave}
          style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#00004d] glow-border"
        >
          <motion.img
            src={project.image}
            alt={`${project.title}: ${project.category} designs by Favour Edemidiong`}
            loading="lazy"
            decoding="async"
            style={{ x: imgX, y: imgY }}
            className="absolute inset-0 h-full w-full scale-[1.22] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.34]"
          />
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#000217]/90 via-[#000217]/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">View project</span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-6 w-6" /></span>
          </div>
        </motion.div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/60">{project.category}</p>
            <h3 className="relative mt-2 inline text-xl font-semibold leading-snug md:text-2xl">
              <span className="bg-gradient-to-r from-white to-white bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{project.title}</span>
            </h3>
          </div>
          <span className="mt-1 text-sm tabular-nums text-white/40">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </Link>
    </motion.li>
  );
}