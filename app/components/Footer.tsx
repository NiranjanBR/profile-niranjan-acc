export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line mt-auto">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-20">
        <p className="font-mono text-[13px] text-signal-ink bg-signal-dim inline-block px-2.5 py-1 rounded-sm mb-6">
          Open to senior / staff frontend roles
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-ink font-medium max-w-2xl leading-tight">
          Let&apos;s build something that&apos;s fast on day one, and stays
          fast.
        </h2>

        <div className="mt-10 flex flex-wrap gap-x-12 gap-y-4 font-mono text-[14px]">
          <a
            href="mailto:brniranjanhegde@gmail.com"
            className="text-ink hover:text-signal-ink transition-colors underline decoration-line underline-offset-4"
          >
            brniranjanhegde@gmail.com
          </a>
          <a
            href="tel:+919591113521"
            className="text-ink hover:text-signal-ink transition-colors underline decoration-line underline-offset-4"
          >
            +91 95911 13521
          </a>
          <a
            href="https://linkedin.com/in/brniranjanhegde"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink hover:text-signal-ink transition-colors underline decoration-line underline-offset-4"
          >
            linkedin.com/in/brniranjanhegde
          </a>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-slate">
          <p>Niranjan B R — Bengaluru, India</p>
          <p className="font-mono">&copy; {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
