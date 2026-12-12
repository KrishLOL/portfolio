"use client";

import { useMemo, useState } from "react";

const VCC = 5;
const VT_UP = 2.9; // round demo thresholds, not datasheet values
const VT_DN = 1.9;

/** Inverting Schmitt trigger: drag the input and watch the output only flip at the two thresholds. */
export function SchmittDemo() {
  const [vin, setVin] = useState(0.5);
  const [out, setOut] = useState(true); // inverting: low input → high output
  const [seed, setSeed] = useState(7);

  const onIn = (v: number) => {
    setVin(v);
    if (v >= VT_UP) setOut(false);
    else if (v <= VT_DN) setOut(true);
  };

  // transfer plot coordinates
  const X = (v: number) => 30 + (v / VCC) * 250;
  const Y = (v: number) => 150 - (v / VCC) * 120;

  return (
    <div className="grid gap-6 rounded-[4px] border border-line bg-panel p-4 md:p-5 lg:grid-cols-2">
      <div>
        <p className="mb-3 font-mono text-xs text-faint">Transfer curve</p>
        <svg viewBox="0 0 300 175" className="h-auto w-full" role="img" aria-label={`Input ${vin.toFixed(2)} volts, output ${out ? "high" : "low"}`}>
          <line x1="30" y1="150" x2="285" y2="150" className="stroke-line" />
          <line x1="30" y1="150" x2="30" y2="20" className="stroke-line" />
          {[VT_DN, VT_UP].map((t) => (
            <g key={t}>
              <line x1={X(t)} y1="22" x2={X(t)} y2="150" className="stroke-[#2f2f35]" strokeDasharray="3 3" />
              <text x={t === VT_UP ? X(t) + 4 : X(t) - 4} y="165" textAnchor={t === VT_UP ? "start" : "end"} className="fill-faint font-mono text-[9px]">
                {t === VT_UP ? "VT+" : "VT−"} {t} V
              </text>
            </g>
          ))}
          <path
            d={`M${X(0)} ${Y(VCC)} H${X(VT_UP)} V${Y(0)} H${X(VCC)} M${X(VT_DN)} ${Y(0)} V${Y(VCC)}`}
            className="fill-none stroke-faint"
            strokeWidth="1.5"
          />
          <path
            d={out ? `M${X(0)} ${Y(VCC)} H${X(VT_UP)}` : `M${X(VT_DN)} ${Y(0)} H${X(VCC)}`}
            className="fill-none stroke-copper"
            strokeWidth="2.5"
          />
          <circle cx={X(vin)} cy={Y(out ? VCC : 0)} r="5" className="fill-copper" />
          <text x="22" y={Y(VCC) + 3} textAnchor="end" className="fill-faint font-mono text-[9px]">
            5
          </text>
          <text x="22" y={Y(0) + 3} textAnchor="end" className="fill-faint font-mono text-[9px]">
            0
          </text>
          <text x="285" y="145" textAnchor="end" className="fill-faint font-mono text-[9px]">
            Vin
          </text>
          <text x="36" y="18" className="fill-faint font-mono text-[9px]">
            Vout
          </text>
        </svg>
        <label htmlFor="vin" className="mt-4 flex items-baseline justify-between font-mono text-xs">
          <span className="text-fg">Input voltage</span>
          <span className="tabular-nums text-copper">
            {vin.toFixed(2)} V → out {out ? "HIGH" : "LOW"}
          </span>
        </label>
        <input
          id="vin"
          type="range"
          min={0}
          max={VCC}
          step={0.01}
          value={vin}
          onChange={(e) => onIn(Number(e.target.value))}
          className="mt-2 w-full accent-[#c98a5b]"
        />
        <p className="mt-2 font-mono text-xs leading-relaxed text-faint">
          Slide up past VT+ and back down: between the lines the output remembers where it came from. The thresholds
          here are round demo numbers; a real HC14&apos;s depend on supply voltage.
        </p>
      </div>
      <NoisyInput seed={seed} onReseed={() => setSeed((s) => s + 1)} />
    </div>
  );
}

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Same noisy signal into a plain comparator and a Schmitt trigger. */
function NoisyInput({ seed, onReseed }: { seed: number; onReseed: () => void }) {
  const { input, plain, schmitt, plainEdges, schmittEdges } = useMemo(() => {
    const r = rng(seed);
    const N = 240;
    const input: number[] = [];
    for (let i = 0; i < N; i++) {
      const base = 2.4 + 1.9 * Math.sin((i / N) * Math.PI * 4 - Math.PI / 2);
      input.push(Math.max(0, Math.min(VCC, base + (r() - 0.5) * 1.1)));
    }
    let s = true;
    const plain = input.map((v) => v < 2.4);
    const schmitt = input.map((v) => {
      if (v >= VT_UP) s = false;
      else if (v <= VT_DN) s = true;
      return s;
    });
    const edges = (a: boolean[]) => a.reduce((n, v, i) => (i && v !== a[i - 1] ? n + 1 : n), 0);
    return { input, plain, schmitt, plainEdges: edges(plain), schmittEdges: edges(schmitt) };
  }, [seed]);

  const w = 300;
  const x = (i: number) => (i / (input.length - 1)) * w;
  const line = (vals: number[], top: number, h: number) =>
    vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${(top + h - (v / VCC) * h).toFixed(1)}`).join(" ");
  const digital = (vals: boolean[], top: number, h: number) => {
    let d = "";
    vals.forEach((v, i) => {
      const y = v ? top : top + h;
      if (i === 0) d += `M0 ${y}`;
      else {
        if (v !== vals[i - 1]) d += ` L${x(i).toFixed(1)} ${vals[i - 1] ? top : top + h}`;
        d += ` L${x(i).toFixed(1)} ${y}`;
      }
    });
    return d;
  };

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <p className="font-mono text-xs text-faint">Why the inputs use Schmitt gates</p>
        <button type="button" onClick={onReseed} className="font-mono text-xs text-muted underline decoration-copper underline-offset-4 hover:text-copper">
          New noise
        </button>
      </div>
      <svg viewBox="0 0 300 200" className="h-auto w-full" role="img" aria-label={`Noisy input. A plain comparator switches ${plainEdges} times, the Schmitt trigger ${schmittEdges} times.`}>
        <text x="0" y="9" className="fill-faint font-mono text-[9px]">
          noisy input
        </text>
        <line x1="0" y1={14 + 50 - (2.4 / VCC) * 50} x2={w} y2={14 + 50 - (2.4 / VCC) * 50} className="stroke-[#2f2f35]" strokeDasharray="3 3" />
        <path d={line(input, 14, 50)} className="fill-none stroke-muted" strokeWidth="1" />
        <text x="0" y="90" className="fill-faint font-mono text-[9px]">
          plain comparator · {plainEdges} edges
        </text>
        <path d={digital(plain, 98, 30)} className="fill-none stroke-[#e0605a]" strokeWidth="1.25" />
        <text x="0" y="152" className="fill-faint font-mono text-[9px]">
          Schmitt trigger · {schmittEdges} edges
        </text>
        <path d={digital(schmitt, 160, 30)} className="fill-none stroke-copper" strokeWidth="1.5" />
      </svg>
      <p className="mt-2 font-mono text-xs leading-relaxed text-faint">
        Two slow cycles with noise on top. A single threshold chatters every time the noise crosses it. Two thresholds
        give one clean edge per crossing, which is what a flip-flop clock or a fault line needs.
      </p>
    </div>
  );
}
