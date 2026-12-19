import Console from "@/components/Console";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, about, projects, experience, education, leadership, skills, languages } from "@/data/content";

const nav = [["About", "#about"], ["Projects", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];

function Heading({ id, children }) {
  return <h2 id={id} className="mb-8 border-b border-line pb-3 text-2xl font-semibold tracking-tight">{children}</h2>;
}

function Tag({ children }) {
  return <span className="rounded border border-line px-2 py-0.5 text-xs text-mute">{children}</span>;
}

export default function Home() {
  const [lead, ...rest] = projects;
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-ink/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Primary">
          <a href="#top" className="font-semibold tracking-tight">{profile.name}</a>
          <div className="flex items-center gap-5 text-sm">
            <ul className="hidden gap-5 sm:flex">
              {nav.map(([l, h]) => (
                <li key={h}><a href={h} className="text-mute transition-colors hover:text-fg">{l}</a></li>
              ))}
            </ul>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        <section className="grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-mute">
              <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
              {profile.status}
            </p>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              {profile.name}, {profile.role}
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mute">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded bg-accent px-5 py-2.5 font-semibold text-ink transition-opacity hover:opacity-90">See the VPN project</a>
              <a href={`mailto:${profile.email}`} className="rounded border border-line px-5 py-2.5 transition-colors hover:border-accent">Email me</a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 text-sm">
              <div><dt className="text-mute">Hands-on in</dt><dd className="mt-1 font-medium">Cisco Packet Tracer, Wireshark, Kali</dd></div>
              <div><dt className="text-mute">Experience</dt><dd className="mt-1 font-medium">4-month security internship</dd></div>
              <div><dt className="text-mute">Based in</dt><dd className="mt-1 font-medium">{profile.location}</dd></div>
            </dl>
          </div>
          <Console />
        </section>

        <section className="py-14" aria-labelledby="about">
          <Heading id="about">About</Heading>
          <div className="max-w-[68ch] space-y-4 leading-relaxed text-mute">
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </section>

        <section className="py-14" aria-labelledby="projects">
          <Heading id="projects">Projects</Heading>
          <article className="group rounded-lg border border-line bg-panel p-6 transition-colors hover:border-accent sm:p-8">
            <p className="text-sm text-accent">Featured project</p>
            <h3 className="mt-2 max-w-[30ch] text-2xl font-semibold leading-snug">{lead.title}</h3>
            <p className="mt-3 max-w-[65ch] leading-relaxed text-mute">{lead.summary}</p>
            <ul className="mt-5 max-w-[70ch] list-disc space-y-2 pl-5 text-mute marker:text-accent">
              {lead.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">{lead.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </article>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <article key={p.title} className="rounded-lg border border-line bg-panel p-6 transition-colors hover:border-accent">
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-mute">{p.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-mute marker:text-accent">
                  {p.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="py-14" aria-labelledby="experience">
          <Heading id="experience">Experience</Heading>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-lg font-semibold">{experience.title}, {experience.company}</h3>
              <p className="mt-1 text-sm text-mute">{experience.place}, {experience.period}</p>
              <ul className="mt-4 max-w-[68ch] list-disc space-y-2.5 pl-5 text-mute marker:text-accent">
                {experience.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold">Education</h3>
                <p className="mt-2 text-mute">{education.degree}</p>
                <p className="text-sm text-mute">{education.school}, {education.period}</p>
              </div>
              <div>
                <h3 className="font-semibold">Leadership</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mute marker:text-accent">
                  {leadership.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14" aria-labelledby="skills">
          <Heading id="skills">Skills</Heading>
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="rounded-lg border border-line p-5">
                <h3 className="mb-3 font-semibold">{g.group}</h3>
                <div className="flex flex-wrap gap-2">{g.items.map((i) => <Tag key={i}>{i}</Tag>)}</div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-mute">Languages: {languages}</p>
        </section>

        <section className="py-14" aria-labelledby="contact">
          <Heading id="contact">Contact</Heading>
          <p className="max-w-[55ch] text-lg leading-relaxed text-mute">
            Hiring for service desk, support or NOC work in Bengaluru? Send me a note and I will reply within a day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded bg-accent px-5 py-2.5 font-semibold text-ink transition-opacity hover:opacity-90">{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded border border-line px-5 py-2.5 transition-colors hover:border-accent">LinkedIn</a>
            <a href={profile.tryhackme} target="_blank" rel="noreferrer" className="rounded border border-line px-5 py-2.5 transition-colors hover:border-accent">TryHackMe</a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="rounded border border-line px-5 py-2.5 transition-colors hover:border-accent">{profile.phone}</a>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-line py-8 text-center text-sm text-mute">
        {profile.name}, {profile.location}
      </footer>
    </>
  );
}
