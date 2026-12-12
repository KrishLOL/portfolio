import type { ReactNode } from "react";

type Props = {
  id: string;
  designator: string;
  title: string;
  children: ReactNode;
};

/** A homepage section: designator label in the left rail, content on the right. */
export function Section({ id, designator, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="font-mono text-xs tracking-wide text-faint">
            <span className="text-copper">{designator}</span> · {title}
          </p>
          <h2 id={`${id}-title`} className="sr-only">
            {title}
          </h2>
        </div>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
