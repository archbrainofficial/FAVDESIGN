import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-5 pb-10 pt-16 md:px-10">
      <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="text-3xl font-semibold md:text-5xl">{profile.name}</p>
          <p className="mt-3 text-muted-foreground">{profile.title}</p>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <a href={profile.phoneHref} className="underline-offset-4 hover:underline">{profile.phone}</a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">WhatsApp</a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Magnetic strength={0.25}>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="Message me on WhatsApp" className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1fbe5b] md:h-20 md:w-20"><WhatsAppIcon className="h-8 w-8" /></a>
          </Magnetic>
          <Magnetic>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="flex h-20 w-20 items-center justify-center rounded-full bg-primary transition hover:bg-[#2b3dff]"><ArrowUp className="h-7 w-7" /></button>
          </Magnetic>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[1300px] items-center justify-between text-xs text-white/50">
        <p>© {new Date().getFullYear()} {profile.brand}. All rights reserved.</p>
        <p>Lagos, Nigeria</p>
      </div>
      <motion.div aria-hidden animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="pointer-events-none mt-10 flex w-max select-none whitespace-nowrap text-[18vw] font-extrabold leading-none text-outline opacity-40">
        <span>FAVOUR'S DESIGN · FAVOUR'S DESIGN · </span><span>FAVOUR'S DESIGN · FAVOUR'S DESIGN · </span>
      </motion.div>
    </footer>
  );
}