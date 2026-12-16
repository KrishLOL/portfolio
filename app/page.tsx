import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { HeroBoard, type BoardPart } from "@/components/hero-board";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { featuredProjects, moreWork } from "@/content/projects";
import { experience, site, skills } from "@/content/site";

const parts: BoardPart[] = [
  { key: "projects", ref: "U1", label: "Projects", href: "#projects", note: `${featuredProjects.length} featured builds, hardware first` },
  { key: "lab", ref: "TP1", label: "Lab", href: "/lab/", note: "Try the safety-light logic yourself" },
  { key: "experience", ref: "J1", label: "Experience", href: "#experience", note: "Teams, jobs and tutoring" },
  { key: "contact", ref: "J2", label: "Contact", href: "#contact", note: "Email is fastest" },
  { key: "skills", ref: "R1", label: "Skills", href: "#skills", note: "Altium, digital logic, TypeScript" },
  { key: "about", ref: "D1", label: "About", href: "/about/", note: "Where I'm from and what I'm after" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <SkillTicker />

      <Section id="projects" designator="U1" title="Projects">
        <div className="grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Section>

      <Section id="more-work" designator="U2" title="More work">
        <ul className="grid gap-4 md:grid-cols-3">
          {moreWork.map((p, i) => {
            const inner = (
              <>
                <p className="flex items-center justify-between font-mono text-[11px] text-faint">
                  <span>{p.date}</span>
                  {p.status ? <span className="text-copper">{p.status}</span> : null}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-fg transition-colors group-hover:text-copper">
                  {p.title}
                  {p.sections ? " →" : ""}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {p.context} · {p.role}
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
              </>
            );
            const cls =
              "glow-card group block h-full rounded-[6px] border border-line bg-panel/50 p-5 transition-colors hover:bg-panel";
            return (
              <li key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                {p.sections ? (
                  <Link href={`/projects/${p.slug}/`} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="experience" designator="J1" title="Experience">
        <ol className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
          {experience.map((e) => (
            <li key={e.role + e.org} className="group flex gap-4 border-b border-line py-4">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line transition-colors group-hover:bg-copper" />
              <div className="min-w-0">
                <p className="text-fg">{e.role}</p>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="mt-1 font-mono text-[11px] text-faint">{e.dates}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" designator="R1" title="Skills">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <div key={s.group} className="glow-card rounded-[6px] border border-line bg-panel/30 p-4">
              <dt className="flex items-center justify-between font-mono text-xs text-faint">
                {s.group}
                <span className="text-copper/70">R1.{i + 1}</span>
              </dt>
              <dd className="mt-3">
                <ul className="space-y-1.5 text-[0.95rem] text-fg">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="about" designator="D1" title="About">
        <div className="grid items-start gap-8 md:grid-cols-9">
          <Image
            src="/images/about/headshot-4x5.webp"
            alt="Srikrishna Venugopal in a black suit, standing outdoors at night in front of string lights"
            width={800}
            height={1000}
            sizes="(min-width: 768px) 220px, 60vw"
            className="h-auto w-full max-w-[220px] rounded-[4px] border border-line md:col-span-2"
          />
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted md:col-span-7">
            <p className="text-xl leading-snug text-fg">
              I&apos;m in second-year Electrical Engineering at Western, in the AI Systems Engineering option, and I
              want to end up designing computer hardware.
            </p>
            <p>
              Anything electrical gets my attention first: PCBs, digital logic, embedded systems, EV electronics. These
              days most of my time goes to Western Formula Racing and to Purpleprint.
            </p>
            <Link href="/about/" className="prose-link inline-block text-sm">
              More about me →
            </Link>
          </div>
        </div>
      </Section>

      <Section id="contact" designator="J2" title="Contact">
        <div className="grid gap-10 lg:grid-cols-2">
          <p className="text-2xl leading-snug tracking-[-0.015em] text-fg md:text-3xl">
            I&apos;m looking for a Summer 2027 co-op in hardware, PCB or embedded work. Email is the fastest way to
            reach me.
          </p>
          <ul className="grid content-start gap-3 font-mono text-sm">
            <ContactLink label="Email" href={`mailto:${site.email}`} text={site.email} />
            <ContactLink label="LinkedIn" href={site.linkedin} text="in/srikrishna-venugopal" />
            <ContactLink label="GitHub" href={site.github} text="github.com/KrishLOL" />
          </ul>
        </div>
      </Section>
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative" data-pointer-area>
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <HeroBackdrop />
        <div className="hero-glow absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ink" />
      </div>
      <div className="relative grid items-center gap-10 pb-14 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-20">
      <div className="lg:col-span-6">
        <p className="flex flex-wrap gap-x-2 font-mono text-xs text-faint">
          <span className="whitespace-nowrap">{site.program}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{site.school}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{site.year}</span>
        </p>
        <h1 id="hero-title" className="mt-5 text-display font-semibold">
          <span className="word-in">{site.name.split(" ")[0]}</span>{" "}
          <span className="word-in copper-text" style={{ ["--d" as string]: "140ms" }}>
            {site.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-xl leading-snug text-fg md:text-[1.375rem]">{site.description}</p>
        <p className="mt-3 text-muted">{site.tagline}</p>

        <div className="mt-7 inline-flex items-stretch overflow-hidden rounded-[3px] border border-line font-mono text-xs">
          <span className="flex items-center gap-2 border-r border-line bg-panel px-3 py-2 text-faint">
            <span aria-hidden="true" className="status-led h-2 w-2 bg-copper" />
            STATUS
          </span>
          <span className="flex items-center px-3 py-2 text-fg">{site.status}</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a href="#projects" className="rounded-[3px] bg-fg px-4 py-2 font-medium text-ink transition-colors hover:bg-copper">
            View projects
          </a>
          <Link href="/lab/" className="rounded-[3px] border border-line px-4 py-2 text-fg transition-colors hover:border-copper hover:text-copper">
            Open the lab
          </Link>
          <a href={site.github} className="prose-link">
            GitHub
          </a>
          <a href={site.linkedin} className="prose-link">
            LinkedIn
          </a>
        </div>

        <dl className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          {site.facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-[11px] text-faint">{f.label}</dt>
              <dd className="mt-1 text-sm text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="lg:col-span-6">
        <HeroBoard parts={parts} idle={
            <>
              <span className="pointer-coarse:hidden">Hover a part to trace it. Click to go there.</span>
              <span className="hidden pointer-coarse:inline">Tap a part to go there.</span>
            </>
          } />
      </div>
      </div>
    </section>
  );
}

const stats = [
  { to: 2, from: 0, suffix: "nd", label: "year of Electrical Engineering at Western, AISE option", href: "/about/", cta: "About me" },
  { to: featuredProjects.length, from: 0, suffix: "", label: "featured projects, from a logic-gate safety board to a live web app", href: "#projects", cta: "See them" },
  { to: 52, from: 0, suffix: "", label: "FSAE 2027 rules tracked in the TSSI/RTML requirements matrix", href: "/projects/tssi-rtml/", cta: "The board" },
  { to: 307, from: 0, suffix: "", label: "Western Engineering courses in Purpleprint, built and run solo", href: "/projects/purpleprint/", cta: "Purpleprint" },
];

function Stats() {
  return (
    <section aria-label="At a glance" className="grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-line bg-line lg:grid-cols-4">
      {stats.map((s, i) => (
        <a
          key={s.label}
          href={s.href}
          className="group flex flex-col bg-ink p-5 transition-colors hover:bg-panel md:p-6"
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
        >
          <span className="font-mono text-3xl font-medium text-fg md:text-4xl">
            <CountUp to={s.to} from={s.from} suffix={s.suffix} />
          </span>
          <span className="mt-2 text-sm leading-snug text-muted">{s.label}</span>
          <span className="mt-auto pt-4 font-mono text-xs text-faint transition-colors group-hover:text-copper">
            {s.cta} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </a>
      ))}
    </section>
  );
}

function SkillTicker() {
  const items = skills.flatMap((s) => s.items);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((it) => (
        <li key={it} className="flex items-center gap-8 whitespace-nowrap font-mono text-sm text-muted">
          {it}
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-copper/70" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee mt-10 overflow-hidden border-y border-line py-4" aria-label="Tools and skills">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function ContactLink({ label, href, text }: { label: string; href: string; text: string }) {
  return (
    <li>
      <a
        href={href}
        className="glow-card group flex items-baseline justify-between gap-4 rounded-[6px] border border-line px-4 py-3.5 transition-colors"
      >
        <span className="text-faint">{label}</span>
        <span className="truncate text-fg transition-colors group-hover:text-copper">{text} →</span>
      </a>
    </li>
  );
}
