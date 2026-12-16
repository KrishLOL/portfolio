import type { ReactNode } from "react";

type Props = {
  id: string;
  designator: string;
  title: string;
  children: ReactNode;
};

/** A homepage section: designator on a short trace, a large title, then full-width content. */
export function Section({ id, designator, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 md:scroll-mt-20 border-t border-line py-12 md:py-16">
      <div data-reveal>
        <div className="mb-8 flex items-end gap-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-faint">
              <span aria-hidden="true" className="rail-via h-2 w-2 shrink-0 rounded-full bg-copper" />
              <span className="text-copper">{designator}</span>
              <span aria-hidden="true" className="rail-trace h-px w-10 bg-copper/60" />
            </div>
            <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-fg md:text-4xl">
              {title}
            </h2>
          </div>
          <span aria-hidden="true" className="rail-trace mb-3 hidden h-px flex-1 bg-gradient-to-r from-line to-transparent sm:block" />
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
