/**
 * Block diagram of the TSSI/RTML board, drawn from the Rev 0 net names.
 * Inputs → input conditioning → fault and HV logic → blinkers → drivers → lamps.
 */
const box = "fill-panel stroke-line";
const label = "fill-fg font-mono text-[11px]";
const sub = "fill-faint font-mono text-[9.5px]";
const wire = "stroke-faint";

type B = { x: number; y: number; w: number; h: number; t: string; s?: string };

const blocks: B[] = [
  { x: 0, y: 20, w: 112, h: 40, t: "HV_RAW", s: "J2" },
  { x: 0, y: 100, w: 112, h: 40, t: "BMS_IN", s: "J3" },
  { x: 0, y: 160, w: 112, h: 40, t: "IMD_IN", s: "J3" },
  { x: 150, y: 20, w: 130, h: 40, t: "Schmitt in", s: "U2A" },
  { x: 150, y: 100, w: 130, h: 100, t: "Divider + Schmitt", s: "U2B, U2C · D4 OR" },
  { x: 320, y: 20, w: 130, h: 40, t: "HV_PRESENT" },
  { x: 320, y: 130, w: 130, h: 40, t: "FAULT" },
  { x: 490, y: 0, w: 150, h: 80, t: "Blinker 1", s: "U2E osc → U3 FF1" },
  { x: 490, y: 105, w: 150, h: 80, t: "Blinker 2", s: "U2F osc → U3 FF2" },
  { x: 490, y: 210, w: 150, h: 40, t: "Inverter", s: "U2D" },
  { x: 680, y: 0, w: 120, h: 80, t: "Q1, Q2", s: "AO3400A" },
  { x: 680, y: 105, w: 120, h: 80, t: "Q4", s: "AO3400A" },
  { x: 680, y: 210, w: 120, h: 40, t: "Q3", s: "AO3400A" },
  { x: 840, y: 0, w: 120, h: 80, t: "RTML × 2", s: "fwd + aft" },
  { x: 840, y: 105, w: 120, h: 80, t: "TSSI red", s: "flash on fault" },
  { x: 840, y: 210, w: 120, h: 40, t: "TSSI green", s: "on when OK" },
];

const wires: [number, number, number, number][] = [
  [112, 40, 150, 40],
  [112, 120, 150, 120],
  [112, 180, 150, 180],
  [280, 40, 320, 40],
  [280, 150, 320, 150],
  [450, 40, 490, 40],
  [450, 150, 470, 150],
  [470, 150, 470, 145],
  [470, 145, 490, 145],
  [470, 150, 470, 230],
  [470, 230, 490, 230],
  [640, 40, 680, 40],
  [640, 145, 680, 145],
  [640, 230, 680, 230],
  [800, 40, 840, 40],
  [800, 145, 840, 145],
  [800, 230, 840, 230],
];

export function TssiDiagram() {
  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-[3px] border border-line bg-ink p-4">
        <svg
          viewBox="-4 -4 970 262"
          className="h-auto w-full min-w-[760px]"
          role="img"
          aria-labelledby="tssi-diagram-title"
        >
          <title id="tssi-diagram-title">
            Block diagram: HV, BMS and IMD inputs pass through Schmitt-trigger inputs to make HV_PRESENT and FAULT.
            HV_PRESENT enables blinker 1, which drives the two RTML lamps. FAULT enables blinker 2 for the red light,
            and an inverter drives the green light when there is no fault.
          </title>
          {wires.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={wire} strokeWidth={1} />
          ))}
          {[470].map((x) => (
            <circle key={x} cx={x} cy={150} r={2.5} className="fill-copper" />
          ))}
          {blocks.map((b) => (
            <g key={b.t + b.x}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={2} className={box} strokeWidth={1} />
              <text x={b.x + 10} y={b.y + (b.s ? b.h / 2 - 2 : b.h / 2 + 4)} className={label}>
                {b.t}
              </text>
              {b.s ? (
                <text x={b.x + 10} y={b.y + b.h / 2 + 13} className={sub}>
                  {b.s}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 font-mono text-xs leading-relaxed text-faint">
        Inputs → fault logic → oscillators → drivers → lamps. Net and designator names match the Rev 0 schematic.
      </figcaption>
    </figure>
  );
}
