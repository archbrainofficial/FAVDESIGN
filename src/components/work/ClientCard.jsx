import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function ClientCard({ work, index, onOpen }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={onOpen}
        aria-label={`View client design ${work.id} full size`}
        className="group block w-full text-left"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#00004d] glow-border">
          <Image
            src={work.image}
            alt={`Client design ${work.id} by Favour Edemidiong`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#000217]/90 via-[#000217]/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">View design</span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
              <Maximize2 className="h-6 w-6" />
            </span>
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/60">Client work</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug md:text-2xl">
              Client design {String(work.id).padStart(2, "0")}
            </h3>
          </div>
          <span className="mt-1 text-sm tabular-nums text-white/40">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </button>
    </motion.li>
  );
}