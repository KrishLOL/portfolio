import Image from "next/image";
import type { Block, Section } from "@/content/types";
import { TssiSim } from "./lab/tssi-sim";
import { TssiDiagram } from "./tssi-diagram";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="max-w-prose text-[1.0625rem] leading-relaxed text-muted">{block.text}</p>;
    case "list":
      return (
        <ul className="max-w-prose space-y-3 text-[1.0625rem] leading-relaxed text-muted">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-copper" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure className="my-8">
          <a href={block.image.src} className="block w-fit max-w-full" aria-label={`Open full size: ${block.image.alt}`}>
            <Image
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width}
              height={block.image.height}
              sizes="(min-width: 1024px) 760px, 100vw"
              className="h-auto max-h-[80vh] w-auto max-w-full rounded-[3px] border border-line bg-panel"
            />
          </a>
          <figcaption className="mt-3 max-w-prose font-mono text-xs leading-relaxed text-faint">
            {block.caption}
          </figcaption>
        </figure>
      );
    case "tssiDiagram":
      return <TssiDiagram />;
    case "tssiSim":
      return <TssiSim compact />;
  }
}

export function ProjectBody({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-14">
      {sections.map((section) => (
        <section key={section.heading} aria-labelledby={slugify(section.heading)} data-reveal>
          <h2
            id={slugify(section.heading)}
            className="mb-5 text-xl font-semibold tracking-[-0.015em] text-fg"
          >
            {section.heading}
          </h2>
          <div className="space-y-5">
            {section.blocks.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
