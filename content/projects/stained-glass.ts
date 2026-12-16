import type { Project } from "../types";

const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/stained-glass/${name}`,
  alt,
  width,
  height,
});

export const stainedGlass: Project = {
  slug: "stained-glass",
  title: "3D-printed stained glass",
  context: "ES 1050 fall project",
  role: "Team of 5",
  date: "Sep to Nov 2025",
  summary:
    "A purple Toronto skyline panel for students' study spaces, designed to block 90% of light. Predicted 88.7% from the CAD, measured 91.2%.",
  specs: [
    "Seven thicknesses from 0.1 to 0.7 mm, one colour",
    "Predicted 88.7%, measured 91.2% light reduction",
    "Appeal survey: 4.9 / 5 from 15 people",
  ],
  thumbnail: img(
    "card.webp",
    "Printed purple stained glass panel showing the Toronto skyline, the CN Tower and a moon, held up on clear polycarbonate",
    1000,
    760,
  ),
  order: 11,
  featured: false,
  facts: [
    { label: "Course", value: "ES 1050, Western Engineering" },
    { label: "Team", value: "5 students" },
    { label: "Dates", value: "Sep to Nov 2025" },
    { label: "Size", value: "110 × 85 mm, 0.1 to 0.7 mm thick" },
    { label: "Print", value: "PETG on a Prusa MK4, 0.10 mm layers, about 33 min, 7.25 g" },
    { label: "CAD", value: "Onshape, PrusaSlicer" },
    { label: "Testing", value: "AS7341 spectrometer rig, calipers, survey" },
    { label: "Sensor", value: "Arduino study timer, Tinkercad and breadboard" },
  ],
  sections: [
    {
      heading: "The brief",
      blocks: [
        {
          type: "p",
          text: "Each ES 1050 team designed a stained glass panel that would be 3D printed onto 2 mm polycarbonate, plus an in-home sensor to check how it performed. The rules: 110 × 85 mm, no thicker than 0.8 mm, thickness in 0.1 mm steps, one filament colour, no walls under 1 mm wide. Each team picked its own user and its own target for how much light the panel should block.",
        },
        {
          type: "p",
          text: "We picked first-year students who study in their rooms. They need a space that helps them focus, calms them down, and doesn't strain their eyes. That pointed us to purple: it's a calm tone, our research suggested it could help short-term memory, and it's Western's colour. A Toronto skyline gave students from the city a reminder of home, and the CN Tower gave the eye one focal point to come back to after a break.",
        },
      ],
    },
    {
      heading: "My role",
      blocks: [
        {
          type: "list",
          items: [
            "Wrote most of the Phase 1 problem definition: the user, the objectives, the constraints and how each would be measured.",
            "Drew the first Toronto skyline sketch, the one we developed into the final design.",
            "Built the appeal survey, collected responses and measured the finished print with calipers.",
          ],
        },
      ],
    },
    {
      heading: "From sketch to printable",
      blocks: [
        {
          type: "p",
          text: "The first concept was too detailed to print. Window grids, railings and a thin spire would all have been narrower than the 0.4 mm nozzle could lay down. Our TA and professor pushed us to simplify, so we cut the buildings to plain blocks, made the CN Tower wider near the top, and gave the moon round craters instead of fine lines.",
        },
        {
          type: "figure",
          image: img(
            "concept.webp",
            "Detailed line drawing of the Toronto skyline in light purple, with window grids on the buildings, the CN Tower, the Rogers Centre dome and a moon",
            938,
            843,
          ),
          caption: "The first concept. Too much fine detail for a 0.4 mm nozzle.",
        },
        {
          type: "p",
          text: "In a stained glass print, thickness is the only thing you can control. A 0.1 mm layer of purple PETG lets most light through and reads as pale lavender. At 0.7 mm it's close to opaque. So before modelling anything, we assigned a thickness to every part of the tower and the moon on paper.",
        },
        {
          type: "figure",
          image: img(
            "thickness-sketch.webp",
            "Pencil sketch on graph paper of the CN Tower and the moon, with each part labelled with a thickness between 0.1 and 0.3 mm",
            571,
            585,
          ),
          caption: "Thicknesses planned on paper before CAD, in mm.",
        },
        {
          type: "p",
          text: "Then we modelled it in Onshape as a 0.7 mm plate with each shape cut back to its own depth. The sky stays at full thickness so the room is mostly dim purple, and the skyline glows in steps from 0.6 mm down to 0.1 mm.",
        },
        {
          type: "figure",
          image: img(
            "thickness-map.webp",
            "Thickness map of the final model: the sky is the darkest at 0.7 mm, the CN Tower and moon are lightest at 0.1 mm, and the buildings are in between",
            1180,
            1040,
          ),
          caption: "Thickness map rendered from our exported STL. Lighter means thinner and brighter.",
        },
        {
          type: "figure",
          image: img(
            "slicer.webp",
            "PrusaSlicer view of the skyline panel on a Prusa MK4 print bed",
            1000,
            760,
          ),
          caption: "Sliced in PrusaSlicer for a Prusa MK4: Generic PETG, 0.10 mm FAST DETAIL, about 33 minutes.",
        },
      ],
    },
    {
      heading: "Predicting the light reduction",
      blocks: [
        {
          type: "p",
          text: "In week 2 we measured how much light purple samples blocked at every thickness from 0.1 to 0.8 mm. That gave a curve from 49.9% at 0.1 mm up to 93.7% at 0.8 mm. We measured the area of each thickness in Onshape and took an area-weighted average.",
        },
        {
          type: "list",
          items: [
            "0.7 mm (the sky): 7,045 mm², 75% of the panel, blocks 92.7%.",
            "0.2, 0.3 and 0.6 mm: 1,767 mm² between them.",
            "0.1, 0.4 and 0.5 mm: 537 mm², the brightest details.",
            "Weighted total: 88.7% predicted reduction, inside our 90% ± 5% target.",
          ],
        },
        {
          type: "p",
          text: "Our Phase 1 document set a 40% target. Once we chose to make the room feel properly purple, we raised it to 90% and designed the thickness map to hit that.",
        },
      ],
    },
    {
      heading: "Testing the print",
      blocks: [
        {
          type: "figure",
          image: img(
            "print.webp",
            "The printed purple stained glass panel held up against a window, showing the Toronto skyline with textured print lines",
            1055,
            843,
          ),
          caption: "The print, back from the lab in week 10.",
        },
        {
          type: "p",
          text: "The course test rig reads light through the panel with an AS7341 multi-channel spectral sensor on an Arduino Nano. We logged eight readings per run, three runs, and compared them with a clear reference sample. The runs agreed to within 0.04 percentage points.",
        },
        {
          type: "list",
          items: [
            "Measured reduction, broadband clear channel: 91.2%. Prediction was 88.7%.",
            "By wavelength: 95.6% at 555 nm (green) and 94.0% at 590 nm, down to 88.6% at 630 nm and 74.8% at 680 nm. Purple lets the red end through, as expected.",
            "Calipers: 109.85 × 84.70 mm against a 110 × 85 mm limit.",
            "Appeal survey: 15 responses, 14 gave five stars and one gave four, for both the concept and the finished print. Our target was above 4 out of 5.",
          ],
        },
        {
          type: "figure",
          image: img(
            "backlit.webp",
            "The panel backlit, glowing purple with the pale skyline and moon standing out",
            1123,
            843,
          ),
          caption: "Backlit. The thin parts glow and the sky stays dark.",
        },
      ],
    },
    {
      heading: "The in-home sensor",
      blocks: [
        {
          type: "p",
          text: "Phase 3 was a sensor to go with the panel. We started with light and temperature monitoring, and I got a test sketch running that raised an alert when the room got too warm. For our user, though, the panel's job is helping people study, so we built a study timer instead. It runs 45 minutes of study and 15 of break, shows total time and time left on an LCD, and flashes an LED and sounds a buzzer at each switch.",
        },
        {
          type: "figure",
          image: img(
            "timer-prototype.webp",
            "Arduino Uno on a breadboard with a red LED lit and a blue 16x2 LCD reading total time and time left",
            843,
            631,
          ),
          caption: "The timer on a breadboard: Arduino Uno, 16×2 LCD, LED and buzzer. We also simulated it in Tinkercad.",
        },
        {
          type: "figure",
          image: img(
            "sensor-case.webp",
            "Onshape model of a purple rectangular case with a lid and a window for the LCD",
            976,
            843,
          ),
          caption: "Case in Onshape, sized for our 35 × 15 × 12.5 cm limit, with a window for the display.",
        },
      ],
    },
    {
      heading: "What I'd do differently",
      blocks: [
        {
          type: "list",
          items: [
            "Run the focus and memory studies. They were the whole reason for choosing purple, and they never got past the plan.",
            "Set the light target from the week 2 sample data. We wrote 40% before we had it and changed to 90% once we were designing.",
            "Start the sensor sooner. We only split up the work for it at the end of October.",
          ],
        },
      ],
    },
  ],
};
