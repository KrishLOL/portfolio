import type { ReactNode } from "react";

type Props = {
  id: string;
  designator: string;
  title: string;
  children: ReactNode;
};

/** A homepage section: designator label on a short trace in the left rail, content on the right. */
export function Section({ id, designator, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-12 md:py-16">
      <div className="grid gap-8 md:grid-cols-12" data-reveal>
        <div className="md:col-span-3">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-faint">
            <span aria-hidden="true" className="rail-via h-2 w-2 shrink-0 rounded-full bg-copper" />
            <span className="text-copper">{designator}</span>
            <span aria-hidden="true" className="rail-trace h-px w-6 bg-copper/60" />
            <span>{title}</span>
          </div>
          <h2 id={`${id}-title`} className="sr-only">
            {title}
          </h2>
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
