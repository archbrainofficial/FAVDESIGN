const notes = ["Objective", "The problem", "Design approach", "Design process", "Final outcome"];

export default function CaseNotes() {
  return (
    <section className="mt-20" aria-label="Case study details">
      <h2 className="text-3xl font-semibold md:text-4xl">Behind the design</h2>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">These details were not included in the source portfolio and are waiting to be completed.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {notes.map((n) => (
          <li key={n} className="rounded-3xl border border-dashed border-white/20 p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/60">{n}</p>
            <p className="mt-3 text-white/60">To be added.</p>
          </li>
        ))}
      </ul>
    </section>
  );
}