export default function Nav() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur bg-paper/85 border-b border-line">
      <nav className="max-w-5xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-mono text-sm tracking-tight text-ink hover:text-signal-ink transition-colors"
        >
          niranjan.dev
        </a>
        <div className="hidden sm:flex items-center gap-8 font-mono text-[13px] text-slate">
          <a href="#experience" className="hover:text-ink transition-colors">
            experience
          </a>
          <a href="#skills" className="hover:text-ink transition-colors">
            skills
          </a>
          <a href="#recognition" className="hover:text-ink transition-colors">
            recognition
          </a>
          <a
            href="#contact"
            className="text-ink border border-ink rounded-full px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            contact
          </a>
        </div>
        <a
          href="#contact"
          className="sm:hidden font-mono text-[13px] text-ink border border-ink rounded-full px-3 py-1.5"
        >
          contact
        </a>
      </nav>
    </header>
  );
}
