const roles = [
  {
    company: "MPOWER Financing",
    role: "Senior Frontend Developer",
    place: "Bengaluru",
    period: "May 2022 — Present",
    tech: ["React", "Remix", "TypeScript", "Mantine", "REST APIs", "Git", "Agile"],
    bullets: [
      "Built scalable React & Remix component libraries and multi-surface dashboards for a US fintech serving international students.",
      "Improved Core Web Vitals (LCP, FID, CLS) through targeted audits, delivering measurable gains in page speed and engagement.",
      "Migrated legacy JS modules to TypeScript, reducing runtime errors and improving developer confidence.",
      "Developed an in-house ops platform using Remix + Mantine, streamlining internal loan processing workflows.",
      "Partnered with UI/UX designers to ship pixel-perfect, WCAG-accessible interfaces; led code reviews and mentored junior developers.",
    ],
  },
  {
    company: "RE-Sure Data Labs",
    role: "Product Engineer II — Web",
    place: "Bengaluru",
    period: "Jan 2019 — Apr 2022",
    tech: ["React", "JavaScript", "REST APIs", "CSS3"],
    bullets: [
      "Sole frontend engineer — architected and built two SaaS products from scratch using React.",
      "Designed wireframes, site maps, and content inventories; integrated REST APIs end-to-end.",
      "Ensured cross-browser compatibility across Chrome, Firefox, and Safari with continuous performance improvements.",
    ],
  },
  {
    company: "Wooqer",
    role: "UI Developer",
    place: "Bengaluru",
    period: "Aug 2016 — Dec 2018",
    tech: ["JavaScript", "jQuery", "HTML5", "CSS3"],
    bullets: [
      "Sole frontend engineer for a full platform UI revamp — designed, implemented, and shipped the new product experience.",
      "Integrated the entire platform with backend services; awarded the Wooqer Excellence Award for measurable UX impact.",
    ],
  },
  {
    company: "Moonraft Innovation Labs",
    role: "Frontend Developer",
    place: "Bengaluru",
    period: "Nov 2014 — Jun 2016",
    tech: ["JavaScript", "HTML5", "CSS3", "jQuery"],
    bullets: [
      "Delivered frontend applications for enterprise clients including Starbucks, ICICI Bank, NTB Sri Lanka, and IDFC Bank.",
      "Core team member owning multiple modules end-to-end; built reusable component libraries shared across projects.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 sm:px-8 py-20 border-t border-line">
      <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium mb-2">
        Experience
      </h2>
      <p className="text-slate mb-14 max-w-xl">
        Four teams, one thread — owning the frontend end-to-end and leaving it
        faster and steadier than I found it.
      </p>

      <div className="relative">
        <div className="hidden sm:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-line" />
        <ol className="space-y-14">
          {roles.map((r) => (
            <li
              key={r.company}
              className="sm:grid sm:grid-cols-[7.5rem_1fr] sm:gap-8"
            >
              <div className="mb-3 sm:mb-0 sm:pr-4 sm:text-right">
                <p className="font-mono text-[12px] text-slate leading-snug">
                  {r.period}
                </p>
              </div>
              <div className="sm:pl-8 relative">
                <span className="hidden sm:block absolute -left-[1.5px] top-1.5 w-2 h-2 rounded-full bg-signal" />
                <h3 className="font-display text-xl text-ink font-medium">
                  {r.role}
                </h3>
                <p className="font-mono text-[13px] text-signal-ink mt-1">
                  {r.company} · {r.place}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {r.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-[15px] text-slate leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-slate-light"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {r.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] text-slate bg-line/60 rounded-sm px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
