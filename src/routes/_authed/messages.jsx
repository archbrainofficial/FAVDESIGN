import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/_authed/messages")({
  ssr: false,
  head: () => ({ meta: [{ title: "Messages | Favour's Design" }] }),
  component: MessagesPage,
});

function MessagesPage() {
  const { user } = Route.useRouteContext();
  const isAdmin = user?.role === "admin";
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!isAdmin) { setItems([]); return; }
    base44.entities.ContactMessage.list({ sort: "-created_date", limit: 200 })
      .then((page) => setItems(page.items))
      .catch(() => setItems([]));
  }, [isAdmin]);

  return (
    <main className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-[900px]">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to portfolio</Link>
        <h1 className="mt-8 text-4xl font-semibold tracking-tight md:text-5xl">Messages</h1>

        {!isAdmin ? (
          <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-muted-foreground">Only the site owner can read the messages sent through the contact form.</p>
        ) : items === null ? (
          <p className="mt-8 text-muted-foreground">Loading messages…</p>
        ) : items.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-white/15 p-8 text-muted-foreground">No messages yet. New enquiries from the contact form will appear here.</p>
        ) : (
          <ul className="mt-8 space-y-4">
            {items.map((m) => (
              <li key={m.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="text-lg font-semibold">{m.name}</p>
                  <p className="text-xs text-white/50">{new Date(m.created_date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" })}</p>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-primary-foreground/60">{m.project_type}</p>
                <a href={`mailto:${m.email}`} className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 underline-offset-4 hover:text-white hover:underline"><Mail className="h-4 w-4" /> {m.email}</a>
                <p className="mt-4 whitespace-pre-line text-muted-foreground">{m.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}