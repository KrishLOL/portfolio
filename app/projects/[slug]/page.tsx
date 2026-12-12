import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectBody } from "@/components/project-body";
import { ScrollTrace } from "@/components/scroll-trace";
import { getProject, projectsWithPages } from "@/content/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projectsWithPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}/`,
      images: project.thumbnail ? [{ url: project.thumbnail.src, alt: project.thumbnail.alt }] : ["/og.png"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project?.sections) notFound();

  return (
    <article className="pb-20 pt-10 md:pt-14">
      <ScrollTrace />
      <Link href="/#projects" className="font-mono text-xs text-faint hover:text-copper">
        ← All projects
      </Link>

      <header className="mt-8 max-w-4xl">
        <p className="font-mono text-xs text-faint">
          {project.context}
          {project.status ? <span className="text-copper"> · {project.status}</span> : null}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">{project.title}</h1>
        <p className="mt-6 text-xl leading-snug text-fg">{project.summary}</p>
        {project.links?.length ? (
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {project.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="prose-link">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:grid-cols-12">
        <aside aria-label="Project specs" className="min-w-0 lg:col-span-3 lg:col-start-10 lg:order-2">
          {project.facts?.length ? (
            <dl className="space-y-4 lg:sticky lg:top-24">
              {project.facts.map((f) => (
                <div key={f.label} className="border-b border-line pb-3">
                  <dt className="font-mono text-xs text-faint">{f.label}</dt>
                  <dd className="mt-1 text-sm text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </aside>
        <div className="min-w-0 lg:col-span-9 lg:order-1">
          <ProjectBody sections={project.sections} />
        </div>
      </div>
    </article>
  );
}
