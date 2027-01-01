import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import { profile } from "@/data/portfolio";

export default function AboutBelief() {
  return (
    <div className="mt-28 space-y-24">
      <figure className="relative mx-auto max-w-4xl text-center">
        <Quote aria-hidden className="mx-auto h-12 w-12 -scale-x-100 fill-primary text-primary" />
        <blockquote className="mt-8 text-2xl font-semibold leading-snug md:text-4xl">
          <TextReveal text={profile.quote} className="justify-center" />
        </blockquote>
        <figcaption className="mt-8 text-sm uppercase tracking-[0.3em] text-white/60">{profile.name}</figcaption>
      </figure>

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">Creative philosophy</p>
          <TextReveal as="h3" text="My belief in design" className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl" />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {profile.belief.map((b, i) => (
            <motion.p key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8 }}>{b}</motion.p>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <InfoCard title="Based in" body="Lagos, Nigeria. Born and raised in Rivers State, originally from Akwa Ibom State." />
        <InfoCard title="Beyond design" body={profile.hobbies.join(" · ")} />
        <InfoCard title="Education & experience" body="Formal education and employment history to be added." placeholder />
      </div>
    </div>
  );
}

function InfoCard({ title, body, placeholder }) {
  return (
    <div className={`rounded-3xl p-7 ${placeholder ? "border border-dashed border-white/25" : "border border-white/10 bg-white/[0.03]"}`}>
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground/60">{title}</p>
      <p className="mt-4 text-lg">{body}</p>
    </div>
  );
}