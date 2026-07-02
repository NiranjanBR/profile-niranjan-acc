const groups = [
  {
    title: "Frontend",
    items: ["React.js", "Remix", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Styling",
    items: ["Tailwind CSS", "Mantine", "Styled Components", "CSS Modules"],
  },
  {
    title: "Performance",
    items: ["Core Web Vitals", "Lighthouse", "Lazy Loading"],
  },
  {
    title: "Tooling & APIs",
    items: ["Git", "REST APIs", "Vite", "Webpack", "Agile / Scrum"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 sm:px-8 py-20 border-t border-line">
      <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium mb-2">
        Skills
      </h2>
      <p className="text-slate mb-12 max-w-xl">
        The everyday toolkit, grouped by what it&apos;s for rather than how
        long the list is.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate mb-4">
              {g.title}
            </p>
            <ul className="space-y-2.5">
              {g.items.map((item) => (
                <li key={item} className="text-[15px] text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
