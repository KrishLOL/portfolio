import type { Metadata } from "next";
import Image from "next/image";
import { education, experience, site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Srikrishna Venugopal: second-year Electrical Engineering (AISE) at Western University, Western Formula Racing electrical team.",
  alternates: { canonical: "/about/" },
};

// Newest first. Dates come straight from content/site.ts.
const timeline = [
  { ...experience[0], kind: "Team" },
  { ...experience[2], kind: "Building" },
  { ...experience[3], kind: "Building" },
  { ...experience[4], kind: "Work" },
  { role: education[0].detail, org: education[0].school, dates: education[0].dates, kind: "School" },
  { ...experience[5], kind: "Volunteer" },
  { role: education[1].detail, org: education[1].school, dates: education[1].dates, kind: "School" },
  { ...experience[1], kind: "Team" },
  { ...experience[6], kind: "Work" },
];

export default function AboutPage() {
  return (
    <div className="pb-16 pt-10 md:pt-14">
      <header className="grid gap-10 border-b border-line pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-faint">
            <span className="text-copper">D1</span> · About
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">Hi, I&apos;m Krish.</h1>
          <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            <p className="text-xl leading-snug text-fg">
              I&apos;m in second-year Electrical Engineering at Western, in the AI Systems Engineering option, and I
              want to end up designing computer hardware.
            </p>
            <p>Anything electrical gets my attention first: PCBs, digital logic, embedded systems, EV electronics.</p>
            <p>
              I grew up in Mississauga and did the IB Diploma at St. Francis Xavier, where I started our school&apos;s
              UWaterloo EV Challenge team. These days most of my time goes to Western Formula Racing and to
              Purpleprint.
            </p>
            <p>
              Outside of engineering: football, hockey, a lot of Drake, and paying too much attention to how brands
              market themselves.
            </p>
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Image
            src="/images/about/headshot-4x5.webp"
            alt="Srikrishna Venugopal in a black suit, standing outdoors at night in front of string lights"
            width={800}
            height={1000}
            priority
            sizes="(min-width: 1024px) 340px, 80vw"
            className="h-auto w-full max-w-[340px] rounded-[4px] border border-line"
          />
          <dl className="mt-6 space-y-3 font-mono text-xs">
            {site.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 border-b border-line pb-2">
                <dt className="text-faint">{f.label}</dt>
                <dd className="text-right text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-labelledby="timeline-title" className="grid gap-8 border-b border-line py-12 lg:grid-cols-12">
        <h2 id="timeline-title" className="font-mono text-xs text-faint lg:col-span-3">
          <span className="text-copper">J1</span> · Timeline
        </h2>
        <ol className="relative lg:col-span-9">
          <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
          {timeline.map((t, i) => (
            <li
              key={t.role + t.org}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${Math.min(i, 5) * 60}ms` }}
              className="group relative grid gap-1 pb-7 pl-8 last:pb-0 sm:grid-cols-12 sm:gap-6"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-ink bg-[#3a3a41] ring-1 ring-line transition-colors group-hover:bg-copper"
              />
              <p className="font-mono text-[11px] text-faint sm:col-span-3 sm:pt-1">{t.dates}</p>
              <div className="sm:col-span-9">
                <p className="text-fg">{t.role}</p>
                <p className="text-sm text-muted">
                  {t.org} <span className="font-mono text-[11px] text-copper/80">· {t.kind}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="bom-title" className="grid gap-8 py-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id="bom-title" className="font-mono text-xs text-faint">
            <span className="text-copper">BOM</span> · Bill of materials
          </h2>
          <p className="mt-3 text-sm text-muted">What I bring to a board, listed the way a board lists its parts.</p>
        </div>
        <div className="overflow-x-auto lg:col-span-9">
          <table className="w-full min-w-[480px] border-collapse font-mono text-xs">
            <thead>
              <tr className="border-b border-line text-left text-faint">
                <th className="py-2 pr-4 font-normal">Ref</th>
                <th className="py-2 pr-4 font-normal">Value</th>
                <th className="py-2 font-normal">Group</th>
              </tr>
            </thead>
            <tbody>
              {skills.flatMap((s, gi) =>
                s.items.map((it, ii) => (
                  <tr key={it} className="border-b border-line/70 transition-colors hover:bg-panel">
                    <td className="py-2 pr-4 text-copper">
                      R{gi + 1}.{ii + 1}
                    </td>
                    <td className="py-2 pr-4 text-fg">{it}</td>
                    <td className="py-2 text-faint">{s.group}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
