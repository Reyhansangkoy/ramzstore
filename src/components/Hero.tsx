import { site, services, projects } from "@/data/site";

function Row({ href, command, label }: { href: string; command: string; label: string }) {
  return (
    <a href={href} className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent/10">
      <span className="min-w-0">
        <span className="block font-mono text-sm text-accent">{command}</span>
        <span className="block truncate text-sm text-mute">{label}</span>
      </span>
      <span aria-hidden="true" className="text-mute transition-transform group-hover:translate-x-1 group-hover:text-white">→</span>
    </a>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero-bg border-b border-line">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
        <div>
          <p className="font-mono text-sm text-accent">{site.brand} · by {site.alias}</p>
          <h1 className="mt-5 text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            Building Digital Solutions That Work.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            Discord bots, web platforms, and automation solutions built to simplify workflows and improve digital experiences.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="btn btn-primary">Explore My Work</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </div>
          <p className="mt-8 text-sm text-mute">{site.location} · Available Worldwide</p>
        </div>

        <nav aria-label="Quick commands" className="card overflow-hidden shadow-2xl shadow-black/50">
          <div className="flex items-center gap-2 border-b border-line px-5 py-4 font-mono text-sm">
            <span className="text-accent">&gt;</span>
            <span className="text-mute">What do you need built?</span>
          </div>
          <div className="p-2">
            {services.map((s) => (
              <Row key={s.command} href="#services" command={s.command} label={s.title} />
            ))}
            <Row href="#work" command="/projects" label={projects.map((p) => p.name).join(", ")} />
            <Row href="#contact" command="/contact" label="Start a conversation" />
          </div>
        </nav>
      </div>
    </section>
  );
}
