"use client";

import { useEffect, useRef, useState } from "react";
import { Switch } from "./switch";

const HV_ON = 60; // volts: must be flashing above this
const HV_OFF = 50; // volts: must be off below this
const LAMP_CHECK_MS = 4000;
const WINDOW_MS = 6000;

type Sample = { t: number; v: number[] };
const CHANNELS = ["HV_PRESENT", "FAULT", "LAMP_CHECK", "RTML", "TSSI_G", "TSSI_R"] as const;

/**
 * Behaviour model of the TSSI/RTML board's Rev A logic.
 * Not a circuit simulation: it applies the same rules the gates do, in the browser.
 */
export function TssiSim({ compact = false }: { compact?: boolean }) {
  const [lv, setLv] = useState(true);
  const [volts, setVolts] = useState(0);
  const [bms, setBms] = useState(true);
  const [imd, setImd] = useState(true);
  const [nets, setNets] = useState<Record<string, boolean>>({});

  const state = useRef({ lv: true, volts: 0, bms: true, imd: true, hv: false, lvOnAt: 0 });
  const lamps = useRef<Record<string, HTMLSpanElement | null>>({});
  const canvas = useRef<HTMLCanvasElement>(null);
  const samples = useRef<Sample[]>([]);

  // keep the animation loop's copy of the inputs current
  useEffect(() => {
    const s = state.current;
    if (lv && !s.lv) s.lvOnAt = performance.now();
    s.lv = lv;
    s.volts = volts;
    s.bms = bms;
    s.imd = imd;
  }, [lv, volts, bms, imd]);

  useEffect(() => {
    state.current.lvOnAt = performance.now();
    let raf = 0;
    let lastNets = "";
    const loop = (now: number) => {
      const s = state.current;
      // comparator with hysteresis
      if (s.volts >= HV_ON) s.hv = true;
      else if (s.volts < HV_OFF) s.hv = false;
      const hv = s.lv && s.hv;
      const fault = s.lv && !(s.bms && s.imd);
      const check = s.lv && now - s.lvOnAt < LAMP_CHECK_MS;
      const clk1 = Math.floor(now / 500) % 2 === 0; // 1 Hz, 50% duty
      const clk2 = Math.floor(now / 160) % 2 === 0; // red flash, rate is illustrative
      const out = {
        HV_PRESENT: hv,
        FAULT: fault,
        LAMP_CHECK: check,
        RTML: s.lv && (check || (hv && clk1)),
        TSSI_G: s.lv && (check || !fault),
        TSSI_R: s.lv && (check || (fault && clk2)),
      };
      for (const k of ["RTML", "TSSI_G", "TSSI_R"] as const) {
        const el = lamps.current[k];
        if (el) el.dataset.on = out[k] ? "1" : "0";
      }
      const key = `${+hv}${+fault}${+check}`;
      if (key !== lastNets) {
        lastNets = key;
        setNets({ HV_PRESENT: hv, FAULT: fault, LAMP_CHECK: check });
      }
      samples.current.push({ t: now, v: CHANNELS.map((c) => (out[c] ? 1 : 0)) });
      while (samples.current.length && now - samples.current[0].t > WINDOW_MS) samples.current.shift();
      draw(canvas.current, samples.current, now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pct = (v: number) => `${(v / 600) * 100}%`;

  return (
    <div className="rounded-[4px] border border-line bg-panel">
      <div className={`grid gap-6 p-4 md:p-5 ${compact ? "" : "lg:grid-cols-2"}`}>
        <fieldset className="space-y-2.5">
          <legend className="mb-3 font-mono text-xs text-faint">Inputs</legend>
          <Switch label="12 V LV power" sub="J1 · power-on starts the 4 s lamp check" checked={lv} onChange={setLv} />
          <Switch label="BMS OK" sub="J3" checked={bms} onChange={setBms} />
          <Switch label="IMD OK" sub="J3" checked={imd} onChange={setImd} />
          <div className="rounded-[3px] border border-line bg-ink px-3 py-3">
            <label htmlFor={compact ? "hv-c" : "hv"} className="flex items-baseline justify-between font-mono text-xs">
              <span className="text-fg">Tractive system voltage</span>
              <span className="tabular-nums text-copper">{volts} V</span>
            </label>
            <div className="relative mt-3">
              <div
                aria-hidden="true"
                className="absolute top-1/2 h-2 -translate-y-1/2 rounded-sm bg-copper/15"
                style={{ left: pct(HV_OFF), width: `calc(${pct(HV_ON)} - ${pct(HV_OFF)})` }}
              />
              <input
                id={compact ? "hv-c" : "hv"}
                type="range"
                min={0}
                max={600}
                step={1}
                value={volts}
                onChange={(e) => setVolts(Number(e.target.value))}
                className="relative w-full accent-[#c98a5b]"
              />
            </div>
            <p className="mt-1 font-mono text-xs text-faint">
              Off below {HV_OFF} V, flashing above {HV_ON} V. In between it holds its last state.
            </p>
          </div>
        </fieldset>

        <div>
          <p className="mb-3 font-mono text-xs text-faint">Lamps</p>
          <div className="grid grid-cols-3 gap-3">
            <Lamp name="RTML" sub="×2, fwd + aft" kind="rtml" refFn={(el) => (lamps.current.RTML = el)} />
            <Lamp name="TSSI" sub="green" kind="green" refFn={(el) => (lamps.current.TSSI_G = el)} />
            <Lamp name="TSSI" sub="red" kind="red" refFn={(el) => (lamps.current.TSSI_R = el)} />
          </div>
          <p className="mb-2 mt-5 font-mono text-xs text-faint">Nets</p>
          <ul className="grid gap-2 font-mono text-xs sm:grid-cols-3">
            {(["HV_PRESENT", "FAULT", "LAMP_CHECK"] as const).map((n) => (
              <li key={n} className="flex items-center gap-2 rounded-[3px] border border-line bg-ink px-2 py-1.5">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${nets[n] ? "bg-copper" : "bg-line"}`}
                />
                <span className="truncate text-muted">{n}</span>
                <span className="ml-auto text-fg">{nets[n] ? 1 : 0}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line p-4 md:p-5">
        <p className="mb-2 flex justify-between font-mono text-xs text-faint">
          <span>Logic analyser · last 6 s</span>
          <span>now →</span>
        </p>
        <canvas
          ref={canvas}
          className="block h-[168px] w-full"
          role="img"
          aria-label="Scrolling logic analyser trace of HV_PRESENT, FAULT, LAMP_CHECK, RTML, TSSI green and TSSI red"
        />
      </div>
    </div>
  );
}

function Lamp({
  name,
  sub,
  kind,
  refFn,
}: {
  name: string;
  sub: string;
  kind: "rtml" | "green" | "red";
  refFn: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[3px] border border-line bg-ink px-2 py-4">
      <span ref={refFn} data-on="0" data-kind={kind} className="lamp h-9 w-9 rounded-full border border-line" />
      <span className="text-center font-mono text-xs leading-tight">
        <span className="block text-fg">{name}</span>
        <span className="block text-faint">{sub}</span>
      </span>
    </div>
  );
}

function draw(c: HTMLCanvasElement | null, data: Sample[], now: number) {
  if (!c) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const labelW = 84;
  const rowH = h / CHANNELS.length;
  const plotW = w - labelW;
  ctx.font = "10px ui-monospace, monospace";
  ctx.textBaseline = "middle";
  // time grid every second
  ctx.strokeStyle = "#1e1e22";
  ctx.lineWidth = 1;
  for (let s = 0; s <= 6; s++) {
    const x = labelW + plotW - ((now % 1000) / WINDOW_MS) * plotW - (s * 1000 * plotW) / WINDOW_MS;
    if (x < labelW) continue;
    ctx.beginPath();
    ctx.moveTo(Math.round(x) + 0.5, 0);
    ctx.lineTo(Math.round(x) + 0.5, h);
    ctx.stroke();
  }
  CHANNELS.forEach((name, i) => {
    const top = i * rowH;
    const hi = top + rowH * 0.25;
    const lo = top + rowH * 0.75;
    ctx.fillStyle = "#8d8d94";
    ctx.fillText(name, 0, top + rowH / 2);
    ctx.strokeStyle = i >= 3 ? "#c98a5b" : "#a3a3a9";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let prev = -1;
    for (let j = 0; j < data.length; j++) {
      const d = data[j];
      const x = labelW + plotW - ((now - d.t) / WINDOW_MS) * plotW;
      const y = d.v[i] ? hi : lo;
      if (j === 0) ctx.moveTo(x, y);
      else {
        if (d.v[i] !== prev) ctx.lineTo(x, prev ? hi : lo);
        ctx.lineTo(x, y);
      }
      prev = d.v[i];
    }
    ctx.stroke();
  });
}
