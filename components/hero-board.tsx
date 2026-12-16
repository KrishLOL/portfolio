"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export type BoardPart = {
  key: string;
  ref: string;
  label: string;
  href: string;
  note: string;
};

type Placed = BoardPart & { x: number; y: number; path: string; padX: number };

// Board is drawn on a 480 × 400 grid. Chip U0 sits in the middle; six parts route out to it at 45°.
const W = 104;
const H = 44;
const layout: Record<string, { x: number; y: number; path: string; padX: number }> = {
  projects: { x: 16, y: 28, path: "M206 150 V94 L172 60 H120", padX: 120 },
  lab: { x: 360, y: 28, path: "M274 150 V94 L308 60 H360", padX: 360 },
  experience: { x: 16, y: 178, path: "M190 200 H120", padX: 120 },
  contact: { x: 360, y: 178, path: "M290 200 H360", padX: 360 },
  skills: { x: 16, y: 328, path: "M206 250 V306 L172 340 H120", padX: 120 },
  about: { x: 360, y: 328, path: "M274 250 V306 L308 340 H360", padX: 360 },
};

// Decorative copper that isn't a link: a ground pour edge, stitching vias and two decoupling caps.
const deco = [
  "M222 150 V120 H250 V108",
  "M258 150 V128",
  "M222 250 V278 H244",
  "M258 250 V270 L268 280",
  "M190 172 H160 L150 162 V130",
  "M290 228 H322 L332 238 V268",
  "M190 228 H164",
  "M290 172 H318",
];
const vias: [number, number][] = [
  [250, 104],
  [258, 124],
  [248, 278],
  [271, 283],
  [150, 126],
  [332, 272],
  [160, 228],
  [322, 172],
  [440, 120],
  [40, 120],
  [440, 280],
  [40, 280],
];

export function HeroBoard({ parts, idle }: { parts: BoardPart[]; idle: ReactNode }) {
  const placed: Placed[] = parts.filter((p) => layout[p.key]).map((p) => ({ ...p, ...layout[p.key] }));
  const [active, setActive] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [motion, setMotion] = useState(false);
  const ledRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // When nothing is hovered, send one signal down a different trace every couple of seconds.
  useEffect(() => {
    if (!motion || active) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2200);
    return () => window.clearInterval(id);
  }, [motion, active]);

  // Status LED next to the chip blinks at 1 Hz, like the RTML.
  useEffect(() => {
    if (!motion) return;
    let on = true;
    const id = window.setInterval(() => {
      on = !on;
      ledRef.current?.setAttribute("data-on", on ? "1" : "0");
    }, 500);
    return () => window.clearInterval(id);
  }, [motion]);

  const idleKey = placed.length ? placed[tick % placed.length].key : null;
  const current = placed.find((p) => p.key === active);

  return (
    <div className="relative">
      <div className="dot-grid rounded-[4px] border border-line bg-panel/60 p-2">
        <svg viewBox="0 0 480 400" className="h-auto w-full select-none" role="group" aria-label="Site map drawn as a circuit board">
          {/* board outline with mounting holes */}
          <rect x="4" y="4" width="472" height="392" rx="10" className="fill-none stroke-line" strokeWidth="1" />
          {[
            [18, 18],
            [462, 18],
            [18, 382],
            [462, 382],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" className="fill-ink stroke-line" />
          ))}

          {deco.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength={100}
              className="board-trace fill-none stroke-[#34343b]"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ ["--len" as string]: 100, ["--d" as string]: `${400 + i * 60}ms` }}
            />
          ))}
          {vias.map(([cx, cy], i) => (
            <circle
              key={`v${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3.2"
              className="board-fade fill-ink stroke-[#3a3a41]"
              strokeWidth="1.5"
              style={{ ["--d" as string]: `${900 + i * 40}ms` }}
            />
          ))}

          {/* routed nets to each part */}
          {placed.map((p, i) => {
            const on = active === p.key;
            return (
              <path
                key={p.key}
                id={`net-${p.key}`}
                d={p.path}
                pathLength={100}
                className={`board-trace fill-none ${on ? "stroke-copper" : "stroke-[#6a5444]"}`}
                strokeWidth={on ? 3 : 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ ["--len" as string]: 100, ["--d" as string]: `${150 + i * 90}ms` }}
              />
            );
          })}

          {/* signals */}
          {motion
            ? placed.map((p) => {
                if (active === p.key) {
                  return (
                    <circle key={`s-${p.key}-on`} r="3.5" className="fill-copper">
                      <animateMotion dur="0.9s" repeatCount="indefinite" path={p.path} />
                    </circle>
                  );
                }
                if (!active && idleKey === p.key) {
                  return (
                    <circle key={`s-${p.key}-${tick}`} r="3" className="fill-copper" opacity="0.85">
                      <animateMotion dur="1.1s" repeatCount="1" fill="freeze" path={p.path} />
                      <animate attributeName="opacity" values="0.9;0.9;0" keyTimes="0;0.85;1" dur="1.1s" fill="freeze" />
                    </circle>
                  );
                }
                return null;
              })
            : null}

          {/* chip U0 */}
          <g className="board-fade" style={{ ["--d" as string]: "0ms" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i}>
                <rect x={198 + i * 15} y="142" width="6" height="8" className="fill-[#6b6b72]" />
                <rect x={198 + i * 15} y="250" width="6" height="8" className="fill-[#6b6b72]" />
                <rect x="182" y={162 + i * 15} width="8" height="6" className="fill-[#6b6b72]" />
                <rect x="290" y={162 + i * 15} width="8" height="6" className="fill-[#6b6b72]" />
              </g>
            ))}
            <rect x="190" y="150" width="100" height="100" rx="4" className="fill-[#18181b] stroke-[#3a3a41]" />
            <circle cx="202" cy="162" r="2.5" className="fill-[#3a3a41]" />
            <text x="240" y="196" textAnchor="middle" className="fill-fg font-mono text-[22px] font-medium">
              SV
            </text>
            <text x="240" y="216" textAnchor="middle" className="fill-faint font-mono text-[10px]">
              U0 · EE 2031
            </text>
            <text x="240" y="236" textAnchor="middle" className="fill-faint font-mono text-[9px]">
              {current ? current.ref : "READY"}
            </text>
          </g>

          {/* status LED */}
          <g className="board-fade" style={{ ["--d" as string]: "1200ms" }}>
            <rect x="300" y="110" width="20" height="12" rx="2" className="fill-[#18181b] stroke-[#3a3a41]" />
            <circle ref={ledRef} cx="310" cy="116" r="3.2" data-on="1" className="led" />
            <text x="324" y="120" className="fill-faint font-mono text-[9px]">
              D0
            </text>
          </g>

          {/* parts */}
          {placed.map((p, i) => {
            const on = active === p.key;
            return (
              <a
                key={p.key}
                href={p.href}
                aria-label={`${p.ref} ${p.label}, ${p.note}`}
                onMouseEnter={() => setActive(p.key)}
                onMouseLeave={() => setActive((a) => (a === p.key ? null : a))}
                onFocus={() => setActive(p.key)}
                onBlur={() => setActive((a) => (a === p.key ? null : a))}
                className="board-fade cursor-pointer outline-none"
                style={{ ["--d" as string]: `${700 + i * 90}ms` }}
              >
                <rect
                  x={p.x}
                  y={p.y}
                  width={W}
                  height={H}
                  rx="3"
                  className={`transition-colors duration-200 ${on ? "fill-[#1f1a16] stroke-copper" : "fill-[#18181b] stroke-[#3a3a41]"}`}
                  strokeWidth={on ? 1.5 : 1}
                />
                {/* solder pad where the trace lands */}
                <rect x={p.padX - 4} y={p.y + H / 2 - 4} width="8" height="8" rx="1" className={on ? "fill-copper" : "fill-[#8a6a52]"} />
                <text x={p.x + 12} y={p.y + 17} className={`font-mono text-[10px] ${on ? "fill-copper" : "fill-faint"}`}>
                  {p.ref}
                </text>
                <text x={p.x + 12} y={p.y + 34} className="fill-fg text-[14px] font-medium">
                  {p.label}
                </text>
              </a>
            );
          })}
        </svg>
      </div>
      <p className="mt-3 min-h-[1.5rem] font-mono text-xs text-muted" aria-live="polite">
        {current ? (
          <>
            <span className="text-copper">{current.ref}</span> · {current.note}
          </>
        ) : (
          <span className="text-faint">{idle}</span>
        )}
      </p>
    </div>
  );
}
