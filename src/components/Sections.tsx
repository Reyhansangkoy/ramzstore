import { site, nav, principles, services, projects, stack } from "@/data/site";
import ProjectVisual from "./ProjectVisual";
import Logo from "./Logo";

export function Heading({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div className="reveal max-w-2xl">
      <h2 id={id} className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">{title}</h2>
      <p className="mt-4 leading-relaxed text-mute">{text}</p>
    </div>
  );
}

const section = "border-b border-line py-20 lg:py-28";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={section}>
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <Heading
          id="about-title"
          title="A small studio, one developer."
          text={`${site.brand} is the independent development studio of ${site.alias}, a developer based in ${site.location} with a strong interest in Discord bot and web development.`}
        />
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="reveal border-t border-line pt-4">
              <h3 className="font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={section}>
      <div className="wrap">
        <Heading id="services-title" title="Services" text="From a single bot command to a full web application, including the API integration and automation that connect them." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="reveal">
              <div className="card card-hover h-full p-7">
                <p className="font-mono text-sm text-accent">{s.command}</p>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{s.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
                  {s.items.map((i) => (
                    <li key={i} className="flex gap-3"><span aria-hidden="true" className="text-accent">+</span>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="reveal mt-8 text-sm text-mute">
          Need something full-stack? Front-end and back-end work can be combined in one project.
        </p>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={section}>
      <div className="wrap">
        <Heading id="work-title" title="Selected work" text="Projects built hands-on, from Discord integrations to transaction tools." />
        <div className="mt-12 space-y-6">
          {projects.map((p, index) => (
            <article key={p.name} className="reveal">
              <div className="card card-hover grid overflow-hidden lg:grid-cols-2">
                <div className={`border-b border-line lg:border-b-0 ${p.image ? "flex items-center bg-black" : "aspect-[16/10] bg-ink lg:aspect-auto"} ${index % 2 ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="mx-auto h-auto max-h-[30rem] w-auto max-w-full" />
                  ) : (
                    <ProjectVisual type={p.visual} />
                  )}
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <p className="font-mono text-sm text-accent">
                    {p.category}{p.status && ` · ${p.status}`}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-mute">{p.description}</p>
                  <ul aria-label="Features" className="mt-6 flex flex-wrap gap-2">
                    {p.highlights.map((h) => <li key={h} className="chip">{h}</li>)}
                  </ul>
                  {p.technologies.length > 0 && (
                    <p className="mt-5 text-sm text-mute">Built with {p.technologies.join(", ")}</p>
                  )}
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6 self-start">View project ↗</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className={section}>
      <div className="wrap">
        <Heading id="stack-title" title="Technology" text="The languages and tools I work with." />
        <dl className="mt-12 border-t border-line">
          {stack.map((g) => (
            <div key={g.group} className="reveal grid gap-3 border-b border-line py-6 md:grid-cols-[16rem_1fr]">
              <dt className="text-mute">{g.group}</dt>
              <dd className="flex flex-wrap gap-x-8 gap-y-2 text-xl font-medium tracking-tight sm:text-2xl">
                {g.items.map((i) => <span key={i}>{i}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo full />
          <p className="mt-4 text-sm">{site.brand} — Independent Development Studio.</p>
          <p className="mt-1 text-sm text-mute">{site.location} · Working Worldwide.</p>
        </div>
        <div className="md:text-right">
          <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm text-mute md:justify-end">
            {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>)}
          </nav>
          <p className="mt-4 text-sm text-mute">
            © <span id="year" suppressHydrationWarning>{new Date().getFullYear()}</span> {site.brand}
          </p>
        </div>
      </div>
    </footer>
  );
}
