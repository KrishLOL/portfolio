import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";

/** A featured project as one editorial row: meta, text, then the image. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/projects/${project.slug}/`;
  return (
    <article data-reveal className="group grid gap-6 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-9 md:gap-10">
      <div className="md:col-span-5">
        <p className="font-mono text-xs text-faint">
          {String(index + 1).padStart(2, "0")} · {project.context}
          {project.status ? <span className="text-copper"> · {project.status}</span> : null}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-fg md:text-[1.75rem]">
          <Link href={href} className="hover:text-copper">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-xs text-muted">
          {project.role} · {project.date}
        </p>
        <p className="mt-4 max-w-prose text-[1.0625rem] leading-relaxed text-muted">{project.summary}</p>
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
          className="mt-6 inline-block text-sm text-fg underline decoration-copper decoration-1 underline-offset-4 hover:text-copper hover:decoration-2"
          aria-label={`View project: ${project.title}`}
        >
          View project →
        </Link>
      </div>
      <Link href={href} tabIndex={-1} aria-hidden="true" className={`overflow-hidden rounded-[4px] md:col-span-4 ${project.thumbnail ? "block" : "hidden md:block"}`}>
        {project.thumbnail ? (
          <Image
            src={project.thumbnail.src}
            alt=""
            width={project.thumbnail.width}
            height={project.thumbnail.height}
            sizes="(min-width: 768px) 420px, 100vw"
            className="aspect-[4/3] w-full rounded-[4px] border border-line bg-panel object-cover object-left-top transition-[transform,border-color] duration-500 group-hover:scale-[1.025] group-hover:border-copper/50"
          />
        ) : (
          <SpecPlate project={project} />
        )}
      </Link>
    </article>
  );
}

/** Stand-in for projects with no photos: their specs set as a plate, no imagery. */
function SpecPlate({ project }: { project: Project }) {
  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-[3px] border border-line bg-panel p-5 font-mono text-xs text-faint">
      <p>{project.title.toUpperCase()}</p>
      <p className="text-muted">Photos: none yet</p>
    </div>
  );
}
