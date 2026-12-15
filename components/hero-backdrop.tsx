/**
 * Faint PCB traces behind the hero, with short copper dashes flowing along them.
 * Pure SVG + CSS, decorative only.
 */
const traces = [
  "M-20 90 H180 L230 140 H420 L460 100 H700",
  "M-20 260 H90 L140 310 H360 L400 350 H620",
  "M1460 70 H1240 L1190 120 H980 L940 80 H760",
  "M1460 520 H1300 L1250 470 H1060 L1020 510 H880",
  "M-20 560 H140 L190 510 H330",
  "M1460 300 H1360 L1320 340 H1180",
  "M600 -20 V40 L640 80 H760",
  "M820 700 V620 L860 580 H1000",
];
const vias: [number, number][] = [
  [700, 100],
  [620, 350],
  [760, 80],
  [880, 510],
  [330, 510],
  [1180, 340],
  [1000, 580],
  [180, 90],
  [1240, 70],
];

export function HeroBackdrop() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 680"
      preserveAspectRatio="xMidYMid slice"
    >
      <g fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d) => (
          <path key={d} d={d} className="stroke-[#1d1d21]" />
        ))}
        {traces.map((d, i) => (
          <path
            key={`f${d}`}
            d={d}
            pathLength={200}
            className="trace-flow stroke-copper/50"
            style={{ ["--d" as string]: `${-i * 1.3}s`, ["--dur" as string]: `${8 + (i % 3) * 2.5}s` }}
          />
        ))}
      </g>
      {vias.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" className="fill-ink stroke-[#2a2a30]" strokeWidth="1.5" />
      ))}
    </svg>
  );
}
