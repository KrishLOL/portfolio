import type { Metadata } from "next";
import Link from "next/link";
import { BlinkTuner } from "@/components/lab/blink-tuner";
import { SchmittDemo } from "@/components/lab/schmitt-demo";
import { TssiSim } from "@/components/lab/tssi-sim";

export const metadata: Metadata = {
  title: "Lab",
  description: "Interactive demos of the logic behind the TSSI/RTML safety-light board: the lamp logic, Schmitt triggers and the RTML blink rate.",
  alternates: { canonical: "/lab/" },
};

const experiments = [
  {
    id: "lamps",
    ref: "TP1",
    title: "Safety-light logic",
    blurb:
      "The whole TSSI/RTML board as a behaviour model. Turn on the low-voltage power and the lamp check runs for 4 s. Push the tractive-system voltage past 60 V and the RTML starts flashing at 1 Hz. Drop the BMS or IMD and the TSSI goes from green to flashing red.",
    el: <TssiSim />,
  },
  {
    id: "schmitt",
    ref: "TP2",
    title: "Schmitt triggers",
    blurb:
      "Every input on the board goes through an SN74HC14. This is why: two thresholds instead of one, so a slow or noisy signal turns into one clean edge.",
    el: <SchmittDemo />,
  },
  {
    id: "blink",
    ref: "TP3",
    title: "Tuning the RTML",
    blurb: "The RTML blink rate is set by one resistor in an RC oscillator. Pick a value and see whether it lands inside the rules.",
    el: <BlinkTuner />,
  },
];

export default function LabPage() {
  return (
    <div className="pb-16 pt-10 md:pt-14">
      <header className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-faint">
            <span className="text-copper">TP</span> · Test points
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">Lab</h1>
          <p className="mt-5 max-w-[38rem] text-xl leading-snug text-fg">
            Small working pieces of the circuits I design, running in your browser. Poke at them.
          </p>
          <p className="mt-3 max-w-[38rem] text-muted">
            They come from my{" "}
            <Link href="/projects/tssi-rtml/" className="prose-link">
              TSSI/RTML indicator board
            </Link>{" "}
            for Western Formula Racing. Each one models behaviour, not electrons, and says where it simplifies.
          </p>
        </div>
        <nav aria-label="Experiments" className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <ol className="space-y-2 font-mono text-xs">
            {experiments.map((e) => (
              <li key={e.id}>
                <a
                  href={`#${e.id}`}
                  className="group flex items-center gap-3 rounded-[3px] border border-line px-3 py-2.5 transition-colors hover:border-copper"
                >
                  <span className="text-copper">{e.ref}</span>
                  <span className="h-px flex-1 bg-line transition-colors group-hover:bg-copper/50" />
                  <span className="text-fg">{e.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {experiments.map((e) => (
        <section key={e.id} id={e.id} aria-labelledby={`${e.id}-title`} className="scroll-mt-28 md:scroll-mt-20 border-b border-line py-12 last:border-b-0">
          <div className="grid gap-6 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 font-mono text-xs text-faint">
                <span aria-hidden="true" className="rail-via h-2 w-2 shrink-0 rounded-full bg-copper" />
                <span className="text-copper">{e.ref}</span>
                <span aria-hidden="true" className="rail-trace h-px w-6 bg-copper/60" />
              </div>
              <h2 id={`${e.id}-title`} className="mt-3 text-2xl font-semibold tracking-[-0.02em]">
                {e.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{e.blurb}</p>
            </div>
            <div className="min-w-0 lg:col-span-8">{e.el}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
