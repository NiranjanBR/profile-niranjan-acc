const awards = [
  {
    title: "Wooqer Excellence Award",
    detail: "For measurable impact on user experience across the platform.",
  },
  {
    title: "Karnataka State Award",
    detail: "Top rank in SSLC board exams — Government of Karnataka.",
  },
];

export default function Recognition() {
  return (
    <section
      id="recognition"
      className="max-w-5xl mx-auto px-6 sm:px-8 py-20 border-t border-line grid sm:grid-cols-2 gap-14"
    >
      <div>
        <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium mb-8">
          Recognition
        </h2>
        <ul className="space-y-6">
          {awards.map((a) => (
            <li key={a.title} className="border-l-2 border-signal pl-4">
              <p className="font-display text-lg text-ink">{a.title}</p>
              <p className="text-sm text-slate mt-1">{a.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium mb-8">
          Education
        </h2>
        <div className="border-l-2 border-line pl-4">
          <p className="font-display text-lg text-ink">
            Bachelor of Engineering
          </p>
          <p className="text-sm text-slate mt-1">PES University, Bengaluru</p>
          <p className="font-mono text-[12px] text-slate-light mt-1">
            2009 — 2013
          </p>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate mt-10 mb-3">
          Languages
        </p>
        <p className="text-[15px] text-ink">English, Kannada, Hindi</p>
      </div>
    </section>
  );
}
