import type { Project } from "../types";

const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/tssi-rtml/${name}`,
  alt,
  width,
  height,
});

export const tssiRtml: Project = {
  slug: "tssi-rtml",
  title: "TSSI / RTML indicator board",
  context: "Western Formula Racing",
  role: "Electrical team · board designer",
  date: "Oct 2026 to now",
  status: "Rev 0 done",
  summary:
    "The car's two safety lights, driven by discrete logic gates instead of a microcontroller.",
  specs: [
    "SN74HC14 Schmitt oscillators into SN74HC74 toggles",
    "Rev 0 schematic, zero ERC errors",
    "52-row requirements matrix against the FSAE 2027 rules",
  ],
  thumbnail: img(
    "card-dark.webp",
    "Schematic detail: two Schmitt-trigger RC oscillators, U2E and U2F, clocking an SN74HC74 dual flip-flop",
    900,
    676,
  ),
  order: 1,
  featured: true,
  facts: [
    { label: "Team", value: "Western Formula Racing, electrical" },
    { label: "Role", value: "Recruit project, sole designer" },
    { label: "Dates", value: "Oct 2026 to now" },
    { label: "Tool", value: "Altium Designer" },
    { label: "Status", value: "Rev 0 frozen, Rev A in progress" },
    { label: "Logic", value: "SN74HC14, SN74HC74" },
    { label: "Drivers", value: "4 × AO3400A, low-side" },
    { label: "Lamp connector", value: "Molex Micro-Fit 3.0, 8 circuits" },
    { label: "Parts", value: "62 designators" },
  ],
  sections: [
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "Every FSAE electric car carries two warning lights near the main hoop. The TSSI is green while the battery management system (BMS) and insulation monitor (IMD) are happy, and flashes red when either one faults. The RTML, the Ready-to-Move Light, flashes whenever the tractive system is live, so anyone near the car knows it can move.",
        },
        {
          type: "p",
          text: "The rules (EV.6.2.6.b) say the RTML has to be controlled directly by the tractive-system voltage through hard-wired electronics. No software in its normal path.",
        },
      ],
    },
    {
      heading: "My role",
      blocks: [
        {
          type: "p",
          text: "This is my recruit project on WFR's electrical team. I own the board from the rules to the schematic: I wrote the requirements matrix, chose the architecture, and drew Rev 0 in Altium from a blank sheet to a clean electrical rules check.",
        },
      ],
    },
    {
      heading: "What I built",
      blocks: [
        { type: "tssiDiagram" },
        {
          type: "p",
          text: "The sheet is split into six blocks, each titled with the question it answers.",
        },
        {
          type: "figure",
          image: img("block-power-dark.webp", "Power input schematic: J1, fuse F1, diode D1, TVS D2, regulator U1 and decoupling capacitors", 1400, 333),
          caption: "Power. 12 V low-voltage supply in on J1, through a 1 A fast fuse (F1), a Schottky for reverse polarity (D1) and a TVS (D2), into an L4940 5 V regulator (U1).",
        },
        {
          type: "figure",
          image: img("block-hv-dark.webp", "High-voltage detect schematic: J2 input with 22k pull-up R1 into Schmitt inverter U2A producing HV_PRESENT", 1400, 522),
          caption: "Is the high voltage on? HV_RAW arrives on J2 with a 22 kΩ pull-up (R1); Schmitt inverter U2A turns it into a clean HV_PRESENT.",
        },
        {
          type: "figure",
          image: img("block-bms-imd-dark.webp", "BMS and IMD input schematic: dividers R2/R3 and R4/R5 into Schmitt inverters U2B and U2C, combined by BAT54C diode D4 into FAULT", 1400, 545),
          caption: "Are the BMS and IMD happy? Each OK line goes through a 20k/10k divider into a Schmitt inverter. A BAT54C (D4) diode-ORs the two faults into one FAULT net with a 10 kΩ pull-down.",
        },
        {
          type: "figure",
          image: img("block-blinkers-dark.webp", "Oscillator schematic: U2E and U2F with 150k feedback resistors R6 and R7 clocking both halves of SN74HC74 U3", 1309, 690),
          caption: "The blinkers. Two Schmitt RC oscillators (U2E with R6, U2F with R7) each clock one half of an SN74HC74 (U3) wired as a toggle. HV_PRESENT and FAULT drive the flip-flops' clear pins.",
        },
        {
          type: "figure",
          image: img("block-drivers-dark.webp", "Lamp driver schematic: four AO3400A MOSFETs Q1 to Q4 with 100 ohm gate resistors and 100k pull-downs, out to 8-pin connector J4", 858, 1445),
          caption: "Lamp switches. Four AO3400A N-MOSFETs (Q1 to Q4) switch the two RTML lamps, green and red, low-side. 100 Ω gate resistors, 100 kΩ pull-downs, all out on an 8-circuit Micro-Fit (J4).",
        },
        {
          type: "figure",
          image: img("block-debug-dark.webp", "Debug LEDs D5 to D7 for 5V, HV and fault, each with a 1k resistor", 736, 573),
          caption: "Debug. Three LEDs (5V, HV, FLT) plus eight test points so every clock and driver can be scoped on the bench.",
        },
        {
          type: "figure",
          image: img("schematic-rev0.webp", "Full Rev 0 schematic of the TSSI/RTML board on one A3 sheet", 2400, 1696),
          caption: "The full Rev 0 sheet, as exported from Altium. The crops above are the same drawing with the colours inverted for this page.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        {
          type: "list",
          items: [
            "Hardwired logic, no microcontroller. The RTML has to be hardwired under the rules. Building the TSSI the same way keeps one design style on the board and leaves no firmware for tech inspection to question.",
            "A flip-flop after each oscillator. An RC Schmitt oscillator's duty cycle depends on the gate's thresholds. Dividing by two through a D flip-flop gives a 50% duty square wave, which both lights need.",
            "Clear pins as the enable. HV_PRESENT and FAULT hold the flip-flops in reset, so a light can't flash unless its condition is true.",
            "Low-side MOSFETs with pull-downs. If the logic loses power, the gates pull low and the lamps stay off. The AO3400A is fully on at a 5 V gate, so the logic drives it directly.",
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "list",
          items: [
            "Rev 0 schematic: zero ERC errors, frozen before partitioning.",
            "Requirements matrix: 52 rows from the FSAE 2027 rules (V1, Sept 2026), each with the rule number, why it applies, and how it gets verified. Rev 0 already meets 5. 11 need a design change, 17 wait on answers from the electrical leads or the chassis CAD, 13 need verifying, and 6 are information only.",
            "Found what looks like a numbering slip in the rulebook: EV.8.3.5.b points to EV.6.1.6e, but the fault behaviour lives in EV.6.1.7. Flagged it in the matrix for the leads.",
          ],
        },
      ],
    },
    {
      heading: "What changes in Rev A",
      blocks: [
        {
          type: "list",
          items: [
            "RTML at 1 Hz. The 2027 rules want 0.66 to 1.33 Hz at 50% duty. Rev 0 runs about 3.6 Hz, so R6 goes from 150 kΩ to about 560 kΩ.",
            "A real HV threshold. The light must be off below 50 V and flashing above 60 V. That needs a comparator with a precise reference and hysteresis in place of the Rev 0 input.",
            "The new lamp check. A power-on RC timer and a Schmitt gate make a LAMP_CHECK signal for about 4 s, diode-ORed into every lamp driver. The rule window is 2 to 6 s, so 4 s leaves room for part tolerances.",
            "TSSI and RTML on separate chips. In Rev 0 they share U2 and U3, so one failed chip would take out both lights.",
          ],
        },
      ],
    },
    {
      heading: "Try it",
      blocks: [
        {
          type: "p",
          text: "This runs the Rev A behaviour in your browser: flip the inputs and watch the lamps and the nets. It follows the same rules the gates do, but it's a model, not a circuit simulation. There's more in the lab.",
        },
        { type: "tssiSim" },
      ],
    },
  ],
};
