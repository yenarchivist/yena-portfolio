export default function Home() {
  return (
    <>
      <header className="mx-auto max-w-3xl px-6 pt-24 pb-16 sm:px-8 sm:pt-32">
        <h1 className="font-serif text-5xl tracking-tight sm:text-6xl">
          YENA KIM
        </h1>

        <ul className="mt-8 space-y-1 text-lg text-foreground/70 sm:text-xl">
          <li>Be curious.</li>
          <li>Try new things.</li>
          <li>Share what works.</li>
        </ul>

        <h2 className="mt-12 text-sm font-medium tracking-[0.2em] text-accent uppercase">
          Curious Non-Developer Building with AI
        </h2>

        <p className="mt-6 max-w-xl leading-relaxed text-foreground/80">
          I work in People &amp; Culture, focusing on AX culture and internal
          communications. I experiment with AI, automation, open source, and
          whatever helps turn curiosity into something that actually works.
        </p>
      </header>

      <main>
        <section className="mx-auto max-w-3xl border-t border-foreground/10 px-6 py-20 sm:px-8 md:grid md:grid-cols-[100px_1fr] md:gap-12 md:py-24">
          <div
            aria-hidden
            className="font-serif text-6xl text-foreground/15 md:text-7xl"
          >
            01
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] text-foreground/50 uppercase">
              Featured Experiment
            </p>

            <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
              Kimi × HTML Screensaver
            </h3>

            <p className="mt-5 text-xs tracking-[0.2em] text-foreground/50 uppercase">
              Status <span className="text-accent">— Working Prototype</span>
            </p>

            <p className="mt-8 max-w-xl leading-relaxed text-foreground/80">
              I originally approached a screensaver project thinking
              primarily about images and video. Kimi suggested an
              HTML-based approach I hadn&apos;t considered, helping me turn
              the idea into a working prototype.
            </p>

            <p className="mt-6 max-w-xl border-l-2 border-accent/40 pl-5 font-serif text-xl leading-relaxed text-foreground/90 italic">
              What interested me wasn&apos;t just that Kimi helped me build
              faster. It changed the solution I was considering in the first
              place.
            </p>

            <a
              href="/demos/kimi-html-screensaver.html"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium tracking-wide uppercase transition-colors hover:border-accent hover:text-accent"
            >
              View Live Demo
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-3xl border-t border-foreground/10 px-6 py-20 sm:px-8 md:grid md:grid-cols-[100px_1fr] md:gap-12 md:py-24">
          <div
            aria-hidden
            className="font-serif text-6xl text-foreground/15 md:text-7xl"
          >
            02
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] text-foreground/50 uppercase">
              More Experiments
            </p>
            <p className="mt-4 text-foreground/60">
              More experiments coming soon.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-3xl border-t border-foreground/10 px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-6 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Seoul, Korea</p>
          <nav className="flex gap-6">
            <a
              href="https://github.com/yenarchivist"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/theyena"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/yenarchivist"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              X
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
