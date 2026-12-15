import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

/** A featured project as a card: image on top, then meta, summary and specs. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/projects/${project.slug}/`;
  return (
    <article
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(index % 2) * 100}ms` }}
      className="glow-card group flex flex-col overflow-hidden rounded-[10px] border border-line bg-panel/40 transition-colors hover:bg-panel/70"
    >
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden border-b border-line">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail.src}
            alt=""
            width={project.thumbnail.width}
            height={project.thumbnail.height}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[16/9] w-full bg-panel object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <SpecPlate project={project} />
        )}
        <span className="absolute left-4 top-4 rounded-[4px] border border-line bg-ink/80 px-2 py-1 font-mono text-[11px] text-fg backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
          {project.status ? <span className="text-copper"> · {project.status}</span> : null}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <p className="font-mono text-xs text-faint">{project.context}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-fg md:text-[1.75rem]">
          <Link href={href} className="transition-colors hover:text-copper">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-xs text-muted">
          {project.role} · {project.date}
        </p>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 space-y-1.5 font-mono text-[0.8125rem] text-fg">
          {project.specs.map((spec) => (
            <li key={spec} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-faint transition-all duration-300 group-hover:w-5 group-hover:bg-copper" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-fg hover:text-copper"
          aria-label={`View project: ${project.title}`}
        >
          View project
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}

/** Stand-in for projects with no photos: a drawn plate, not a fake image. */
function SpecPlate({ project }: { project: Project }) {
  return (
    <div className="dot-grid flex aspect-[16/9] w-full flex-col justify-end bg-panel p-5 font-mono text-xs text-faint">
      <p className="text-muted">{project.title.toUpperCase()}</p>
      <p className="mt-1">Photos: none yet</p>
    </div>
  );
}
