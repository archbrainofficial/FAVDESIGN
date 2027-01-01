import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { base44 } from "@/api/base44Client";
import { emailContactMessage } from "@/lib/server-fns";
import SuccessCheck from "@/components/contact/SuccessCheck";

const types = ["Graphic Design", "Social Media Management", "Design Coaching", "Something else"];
const field = "w-full rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-base outline-none transition focus:border-primary focus:bg-white/[0.07] focus:ring-2 focus:ring-primary/40";

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Tell me a little more (at least 10 characters).";
  return e;
}

export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", project_type: types[0], message: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [fail, setFail] = useState("");
  const sendEmail = useServerFn(emailContactMessage);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    setFail("");
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      const record = await base44.entities.ContactMessage.create({ ...v, name: v.name.trim(), email: v.email.trim(), message: v.message.trim() });
      sendEmail({ data: { id: record.id } }).catch(() => {});
      setSent(true);
    } catch (err) {
      setFail("Your message could not be sent. Please try again, or call 09049639543.");
    } finally {
      setBusy(false);
    }
  };

  if (sent) return <SuccessCheck />;

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="cf-name" className="mb-2 block text-sm text-white/70">Your name</label>
        <input id="cf-name" className={field} value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <p className="mt-2 text-sm text-red-400" role="alert">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-2 block text-sm text-white/70">Email address</label>
        <input id="cf-email" type="email" className={field} value={v.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <p className="mt-2 text-sm text-red-400" role="alert">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="cf-type" className="mb-2 block text-sm text-white/70">Project type</label>
        <select id="cf-type" className={`${field} bg-[#000217]`} value={v.project_type} onChange={set("project_type")}>
          {types.map((t) => <option key={t} value={t} className="bg-[#000217]">{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-msg" className="mb-2 block text-sm text-white/70">Message</label>
        <textarea id="cf-msg" rows={5} className={field} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-2 text-sm text-red-400" role="alert">{errors.message}</p>}
      </div>
      {fail && <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200" role="alert">{fail}</p>}
      <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold transition hover:bg-[#2b3dff] disabled:opacity-60 md:w-auto">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}
        {busy ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}