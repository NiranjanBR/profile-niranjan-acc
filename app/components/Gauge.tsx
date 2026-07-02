"use client";

import { useEffect, useRef, useState } from "react";

export default function Gauge({
  score = 96,
  label = "Core Web Vitals",
  sublabel = "avg. score across shipped audits",
}: {
  score?: number;
  label?: string;
  sublabel?: string;
}) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const t = setTimeout(() => setProgress(score), 150);
          observer.disconnect();
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [score]);

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div ref={ref} className="flex items-center gap-5">
      <svg width="176" height="176" viewBox="0 0 176 176" className="shrink-0">
        <circle
          cx="88"
          cy="88"
          r={radius}
          fill="none"
          stroke="var(--line)"
          strokeWidth="8"
        />
        <circle
          className="gauge-ring"
          cx="88"
          cy="88"
          r={radius}
          fill="none"
          stroke="var(--signal)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 88 88)"
        />
        <text
          x="88"
          y="82"
          textAnchor="middle"
          className="font-display"
          fontSize="42"
          fontWeight="500"
          fill="var(--ink)"
        >
          {progress}
        </text>
        <text
          x="88"
          y="106"
          textAnchor="middle"
          className="font-mono"
          fontSize="11"
          fill="var(--slate)"
          letterSpacing="0.05em"
        >
          / 100
        </text>
      </svg>
      <div className="max-w-[9.5rem]">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-signal-ink bg-signal-dim inline-block px-2 py-1 rounded-sm mb-2">
          {label}
        </p>
        <p className="text-sm text-slate leading-snug">{sublabel}</p>
      </div>
    </div>
  );
}
