import { AtSign, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import TextReveal from "@/components/TextReveal";
import ContactForm from "@/components/contact/ContactForm";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(10,28,255,0.5),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1300px]">
        <TextReveal as="h2" text="LET'S CREATE SOMETHING MEANINGFUL." className="text-[13vw] font-extrabold leading-[0.9] tracking-tighter md:text-[8.5vw]" />
        <div className="mt-20 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-8">
            <p className="max-w-md text-lg text-muted-foreground">Have a brand to build or a feed to run? Tell me about it and let's make something visually strong, strategically aligned and built to perform.</p>
            <ul className="space-y-4">
              <li><a href={profile.phoneHref} className="group flex items-center gap-4 text-xl font-medium"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary"><Phone className="h-5 w-5" /></span><span className="border-b border-transparent group-hover:border-white">{profile.phone}</span></a></li>
              <li><a href={profile.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-xl font-medium"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary"><MessageCircle className="h-5 w-5" /></span><span className="border-b border-transparent group-hover:border-white">Message on WhatsApp</span></a></li>
              <li><a href={profile.emailHref} className="group flex items-center gap-4 text-xl font-medium"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary"><Mail className="h-5 w-5" /></span><span className="break-all border-b border-transparent group-hover:border-white">{profile.email}</span></a></li>
              <li><a href={profile.xHref} target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-xl font-medium"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary"><AtSign className="h-5 w-5" /></span><span className="border-b border-transparent group-hover:border-white">{profile.xHandle} on X</span></a></li>
              <li className="flex items-center gap-4 text-xl font-medium"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10"><MapPin className="h-5 w-5" /></span>{profile.location}</li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[#000217]/60 p-6 backdrop-blur md:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}