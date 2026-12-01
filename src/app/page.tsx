export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
      <div aria-hidden className="orb orb-a" />
      <div aria-hidden className="orb orb-b" />

      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-foreground/70">
          <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
          In production
        </span>

        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Coming soon
        </h1>

        <p className="mt-6 text-lg leading-8 text-foreground/65">
          Our website is coming soon. An animation portfolio is being
          frame-by-frame brought to life — check back shortly.
        </p>

        <div aria-hidden className="mt-10 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="frame h-2 w-8 rounded-full bg-foreground/20"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
