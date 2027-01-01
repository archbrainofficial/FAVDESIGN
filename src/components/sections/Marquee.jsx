const words = ["Graphic Design", "Social Media Manager", "Design Coach", "Adobe Photoshop", "Adobe Illustrator", "Figma", "Brand Consistency"];

export default function Marquee({ reverse = false, outline = false }) {
  const row = [...words, ...words];
  return (
    <div aria-hidden className="overflow-hidden border-y border-white/10 bg-[#00004d]/40 py-5">
      <div className={`marquee-track flex w-max gap-10 whitespace-nowrap ${reverse ? "marquee-reverse" : ""}`}>
        {[...row, ...row].map((w, i) => (
          <span key={i} className={`flex items-center gap-10 text-3xl font-semibold uppercase tracking-tight md:text-5xl ${outline ? "text-outline" : "text-white"}`}>
            {w}
            <span className="h-2 w-2 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}