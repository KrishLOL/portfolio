"use client";

import { useEffect, useRef, useState } from "react";

// Rev 0: R6 = 150 kΩ gives about 3.6 Hz after the flip-flop. Frequency scales with 1/R.
const K = 150 * 3.6;
const LO = 0.66;
const HI = 1.33;
const steps = [100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000];

/** Pick R6 from E12 values and watch the RTML blink at the resulting rate. */
export function BlinkTuner() {
  const [i, setI] = useState(2);
  const r = steps[i];
  const f = K / r;
  const ok = f >= LO && f <= HI;
  const led = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const on = Math.floor(((now - start) / 1000) * f * 2) % 2 === 0;
      if (led.current) led.current.dataset.on = on ? "1" : "0";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [f]);

  const pos = (hz: number) => `${(Math.log(hz / 0.5) / Math.log(6 / 0.5)) * 100}%`;

  return (
    <div className="grid items-center gap-6 rounded-[4px] border border-line bg-panel p-4 md:grid-cols-[auto_1fr] md:p-5">
      <div className="flex items-center gap-4 md:flex-col md:px-6">
        <span ref={led} data-on="0" data-kind="rtml" className="lamp h-14 w-14 rounded-full border border-line" />
        <p className="font-mono text-xs">
          <span className="block text-2xl tabular-nums text-fg">{f.toFixed(2)} Hz</span>
          <span className={ok ? "text-copper" : "text-faint"}>{ok ? "inside the rule window" : "outside 0.66 to 1.33 Hz"}</span>
        </p>
      </div>
      <div>
        <label htmlFor="r6" className="flex items-baseline justify-between font-mono text-xs">
          <span className="text-fg">R6, oscillator feedback resistor</span>
          <span className="tabular-nums text-copper">{r >= 1000 ? "1 MΩ" : `${r} kΩ`}</span>
        </label>
        <input
          id="r6"
          type="range"
          min={0}
          max={steps.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="mt-3 w-full accent-[#c98a5b]"
          aria-valuetext={`${r} kilohms, ${f.toFixed(2)} hertz`}
        />
        <div className="relative mt-5 h-6 rounded-sm border border-line bg-ink">
          <div className="absolute inset-y-0 bg-copper/15" style={{ left: pos(LO), width: `calc(${pos(HI)} - ${pos(LO)})` }} />
          <div className="absolute inset-y-0 w-0.5 bg-copper transition-[left] duration-300" style={{ left: pos(f) }} />
          <span className="absolute -bottom-5 left-0 font-mono text-[10px] text-faint">0.5 Hz</span>
          <span className="absolute -bottom-5 font-mono text-[10px] text-faint" style={{ left: pos(1), transform: "translateX(-50%)" }}>
            1 Hz
          </span>
          <span className="absolute -bottom-5 right-0 font-mono text-[10px] text-faint">6 Hz</span>
        </div>
        <p className="mt-8 font-mono text-xs leading-relaxed text-faint">
          Rev 0 used 150 kΩ and blinked at about 3.6 Hz. The 2027 rules want 0.66 to 1.33 Hz, so Rev A moves R6 to about
          560 kΩ. This scales from the Rev 0 point, so treat it as a sketch, not a measurement.
        </p>
      </div>
    </div>
  );
}
