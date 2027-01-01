import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import Hero from "@/components/hero/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Toolkit from "@/components/sections/Toolkit";
import Contact from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Favour Edemidiong | Graphic Designer & Social Media Manager" },
      { name: "description", content: "Portfolio of Favour Edemidiong (Favour's Design): graphic designer and social media manager in Lagos, Nigeria." },
    ],
  }),
  component: Home,
});

function Home() {
  const [loaded, setLoaded] = useState(false);
  const done = useCallback(() => setLoaded(true), []);
  return (
    <main>
      <AnimatePresence>{!loaded && <LoadingScreen onDone={done} />}</AnimatePresence>
      <Hero ready={loaded} />
      <Marquee />
      <About />
      <Work />
      <Marquee reverse outline />
      <Services />
      <Toolkit />
      <Contact />
    </main>
  );
}