import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { nav } from "@/data/portfolio";

export default function SiteNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    if (pathname !== "/") { setActive(""); return undefined; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const t = setTimeout(() => nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); }), 300);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${scrolled ? "border border-white/10 bg-[#000217]/70 backdrop-blur-xl" : "border border-transparent bg-transparent"}`}
        >
          <Link to="/" hash="home" className="text-sm font-bold tracking-tight">Favour<span className="text-primary">.</span></Link>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const on = n.to ? pathname.startsWith(n.to) : pathname === "/" && active === n.id;
              const cls = "relative block rounded-full px-4 py-2 text-sm text-white/80 transition hover:text-white";
              const pill = on && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-primary/80" />;
              return (
                <li key={n.id}>
                  {n.to ? (
                    <Link to={n.to} className={cls}>{pill}{n.label}</Link>
                  ) : (
                    <Link to="/" hash={n.id} className={cls}>{pill}{n.label}</Link>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="hidden md:block">
            <Magnetic strength={0.25}>
              <Link to="/" hash="contact" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#000217] transition hover:bg-primary hover:text-white">Let's talk</Link>
            </Magnetic>
          </div>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-full p-2 md:hidden"><Menu className="h-5 w-5" /></button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-gradient-to-b from-primary to-[#00004d] px-8 pb-10 pt-6 md:hidden"
          >
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="self-end rounded-full p-2"><X className="h-6 w-6" /></button>
            <ul className="mt-10 flex flex-1 flex-col gap-3">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07 }}>
                  {n.to ? (
                    <Link to={n.to} onClick={() => setOpen(false)} className="text-5xl font-semibold tracking-tight">{n.label}</Link>
                  ) : (
                    <Link to="/" hash={n.id} onClick={() => setOpen(false)} className="text-5xl font-semibold tracking-tight">{n.label}</Link>
                  )}
                </motion.li>
              ))}
            </ul>
            <p className="text-sm text-white/70">Favour Edemidiong · Lagos, Nigeria</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}