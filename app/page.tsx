import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { featuredProjects, moreWork } from "@/content/projects";
import { education, experience, site, skills } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <Section id="projects" designator="U1" title="Projects">
        <div>
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Section>

      <Section id="more-work" designator="U2" title="More work">
        <ul className="divide-y divide-line border-b border-line">
          {moreWork.map((p) => (
            <li key={p.slug} className="grid gap-2 py-5 md:grid-cols-9 md:gap-8">
              <p className="font-mono text-xs text-faint md:col-span-2 md:pt-1">{p.date}</p>
              <div className="md:col-span-7">
                <h3 className="text-lg font-semibold tracking-[-0.01em]">
                  {p.sections ? (
                    <Link href={`/projects/${p.slug}/`} className="hover:text-copper">
                      {p.title} →
                    </Link>
                  ) : (
                    p.title
                  )}
                  {p.status ? <span className="ml-3 font-mono text-xs font-normal text-copper">{p.status}</span> : null}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {p.context} · {p.role}
                </p>
                <p className="mt-2 max-w-prose leading-relaxed text-muted">{p.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" designator="J1" title="Experience">
        <ol className="divide-y divide-line border-b border-line">
          {experience.map((e) => (
            <li key={e.role + e.org} className="grid gap-1 py-4 sm:grid-cols-9 sm:gap-8">
              <p className="font-mono text-xs text-faint sm:col-span-3 sm:pt-1">{e.dates}</p>
              <p className="sm:col-span-6">
                <span className="text-fg">{e.role}</span>
                <span className="text-muted"> · {e.org}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" designator="R1" title="Skills">
        <dl className="grid gap-8 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-mono text-xs text-faint">{s.group}</dt>
              <dd className="mt-2 leading-relaxed text-fg">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="about" designator="D1" title="About">
        <div className="grid gap-10 md:grid-cols-9">
          <div className="md:col-span-3">
            <Image
              src="/images/about/headshot-4x5.webp"
              alt="Srikrishna Venugopal in a black suit, standing outdoors at night in front of string lights"
              width={800}
              height={1000}
              sizes="(min-width: 768px) 260px, 70vw"
              className="h-auto w-full max-w-[280px] rounded-[3px] border border-line"
            />
          </div>
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted md:col-span-6">
            <p>
              I&apos;m in second-year Electrical Engineering at Western, in the AI Systems Engineering option, and I
              want to end up designing computer hardware. Anything electrical gets my attention first: PCBs, digital
              logic, embedded systems, EV electronics.
            </p>
            <p>
              I grew up in Mississauga and did the IB Diploma at St. Francis Xavier, where I started our school&apos;s
              UWaterloo EV Challenge team. These days most of my time goes to Western Formula Racing and to
              Purpleprint.
            </p>
            <p>
              Outside of engineering: football, hockey, a lot of Drake, and paying too much attention to how brands
              market themselves.
            </p>
            <dl className="mt-8 space-y-4 border-t border-line pt-6">
              {education.map((ed) => (
                <div key={ed.school} className="grid gap-1 sm:grid-cols-6 sm:gap-6">
                  <dt className="font-mono text-xs text-faint sm:col-span-2 sm:pt-1">{ed.dates}</dt>
                  <dd className="sm:col-span-4">
                    <span className="text-fg">{ed.school}</span>
                    <br />
                    <span className="text-sm">{ed.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="contact" designator="J2" title="Contact">
        <p className="max-w-prose text-2xl leading-snug tracking-[-0.015em] text-fg md:text-3xl">
          I&apos;m looking for a Summer 2027 co-op in hardware, PCB or embedded work. Email is the fastest way to reach
          me.
        </p>
        <ul className="mt-8 grid gap-3 font-mono text-sm sm:grid-cols-2">
          <ContactLink label="Email" href={`mailto:${site.email}`} text={site.email} />
          <ContactLink label="LinkedIn" href={site.linkedin} text="in/srikrishna-venugopal" />
          <ContactLink label="GitHub" href={site.github} text="github.com/KrishLOL" />
          <ContactLink label="Résumé" href={site.resume} text="resume.pdf" />
        </ul>
      </Section>
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grid gap-12 pb-16 pt-14 md:grid-cols-12 md:pb-24 md:pt-24">
      <div className="md:col-span-8">
        <p className="inline-flex items-center gap-2 rounded-[3px] border border-line px-2.5 py-1 font-mono text-xs text-fg">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper" />
          {site.status}
        </p>
        <h1 id="hero-title" className="mt-8 text-display font-semibold">
          {site.name}
        </h1>
        <p className="mt-4 font-mono text-sm text-muted">
          {site.program} · {site.school} · {site.year}
        </p>
        <p className="mt-8 max-w-[34rem] text-xl leading-snug text-fg md:text-[1.375rem]">{site.description}</p>
        <p className="mt-3 text-muted">{site.tagline}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a
            href="#projects"
            className="rounded-[3px] bg-fg px-4 py-2 font-medium text-ink transition-colors hover:bg-copper"
          >
            View projects
          </a>
          <a href={site.resume} className="prose-link">
            Résumé
          </a>
          <a href={`mailto:${site.email}`} className="prose-link">
            Email
          </a>
          <a href={site.github} className="prose-link">
            GitHub
          </a>
          <a href={site.linkedin} className="prose-link">
            LinkedIn
          </a>
        </div>
      </div>
      <aside aria-label="Quick facts" className="md:col-span-4 md:pt-16">
        <dl className="space-y-5 border-l border-line pl-5">
          {site.facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-xs text-faint">{f.label}</dt>
              <dd className="mt-1 text-fg">{f.value}</dd>
            </div>
          ))}
          <div>
            <dt className="font-mono text-xs text-faint">Currently</dt>
            <dd className="mt-1 text-muted">{site.currently}</dd>
          </div>
        </dl>
      </aside>
    </section>
  );
}

function ContactLink({ label, href, text }: { label: string; href: string; text: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
      <span className="text-faint">{label}</span>
      <a href={href} className="prose-link truncate">
        {text}
      </a>
    </li>
  );
}
