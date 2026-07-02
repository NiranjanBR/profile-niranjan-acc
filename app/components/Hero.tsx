import Gauge from "./Gauge";

const stats = [
  { value: "10+", label: "years in frontend" },
  { value: "4", label: "product teams" },
  { value: "2", label: "excellence awards" },
];

export default function Hero() {
  return (
    <section id="top" className="max-w-5xl mx-auto px-6 sm:px-8 pt-16 sm:pt-24 pb-20">
      <p className="font-mono text-[13px] text-slate mb-6">
        Bengaluru, India — open to senior / staff frontend roles
      </p>

      <h1 className="font-display text-[2.75rem] sm:text-[4.25rem] leading-[1.02] tracking-tight text-ink font-medium max-w-3xl">
        Niranjan B R builds interfaces that are fast, and stay fast.
      </h1>

      <p className="mt-7 text-lg sm:text-xl text-slate max-w-2xl leading-relaxed">
        Senior Frontend Developer with 10+ years shipping scalable, performant
        products across fintech, SaaS, and enterprise. React and Remix
        specialist — I own features end-to-end, chase down every millisecond
        of load time, and raise the bar for the teams I work in.
      </p>

      <div className="mt-12 flex flex-wrap items-center gap-x-16 gap-y-10">
        <Gauge />

        <dl className="flex gap-10 sm:gap-14">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl sm:text-4xl text-ink font-medium">
                {s.value}
              </dd>
              <dd className="font-mono text-[12px] text-slate mt-1 max-w-[7rem]">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <a
          href="#experience"
          className="font-mono text-[13px] bg-ink text-paper rounded-full px-5 py-2.5 hover:bg-signal-ink transition-colors"
        >
          See the work →
        </a>
        <a
          href="mailto:brniranjanhegde@gmail.com"
          className="font-mono text-[13px] border border-line text-ink rounded-full px-5 py-2.5 hover:border-ink transition-colors"
        >
          brniranjanhegde@gmail.com
        </a>
      </div>
    </section>
  );
}
