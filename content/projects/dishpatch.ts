import type { Project } from "../types";

const img = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/dishpatch/${name}`,
  alt,
  width,
  height,
});

export const dishpatch: Project = {
  slug: "dishpatch",
  title: "DishPatch",
  context: "ES 1050 design project",
  role: "Team of 6 · mechanism and sensing",
  date: "Jan to Apr 2026",
  summary:
    "A robot add-on that collects dirty plates from each floor of Essex Hall and carries them back to the dining hall.",
  specs: [
    "BMI160 → Arduino Uno → Raspberry Pi Zero 2 W tilt prototype",
    "Picked a 0.5B local model over 4B to keep the dashboard live",
    "$895 bill of materials",
  ],
  thumbnail: img(
    "card.webp",
    "DishPatch prototype: BMI160 IMU and Arduino Uno wired on a breadboard inside a white housing",
    1000,
    750,
  ),
  order: 3,
  featured: true,
  facts: [
    { label: "Course", value: "ES 1050, Western Engineering" },
    { label: "Team", value: "6 students" },
    { label: "Dates", value: "Jan to Apr 2026" },
    { label: "Shown at", value: "ES 1050 Design Showcase, 7 Apr 2026" },
    { label: "Sensing", value: "BMI160 IMU, force sensor" },
    { label: "Compute", value: "Arduino Uno, Raspberry Pi Zero 2 W" },
    { label: "CAD", value: "Onshape" },
    { label: "BOM", value: "$894.61" },
  ],
  sections: [
    {
      heading: "Problem",
      blocks: [
        {
          type: "p",
          text: "Plates leave the Essex Hall dining hall and don't come back. They pile up across 6 floors and 12 wings of residence, which is a hygiene problem in the rooms and a cost for dining services.",
        },
      ],
    },
    {
      heading: "My role",
      blocks: [
        {
          type: "p",
          text: "I co-designed the two-part concept, specified the self-levelling container, the force-sensor trigger and the clamp, and modelled the pulley mechanism in Onshape.",
        },
      ],
    },
    {
      heading: "What I built",
      blocks: [
        {
          type: "p",
          text: "DishPatch has two parts. A station on each floor has a clear loading area where students drop plates; they stack inside until the robot arrives. The robot carries a bin, parks under the stack, and the station lowers the plates straight down into it. A gyroscope keeps the container level using motors and cables, a force sensor tells the station when there's enough load to dispense, and a clamp locks the container to the robot.",
        },
        {
          type: "figure",
          image: img("process.webp", "Process diagram: student drops plate, plates held in station, force sensor monitors weight, threshold reached, robot dispatched, plates dispensed, gyroscope stabilises bin", 812, 884),
          caption: "The full cycle, from a student dropping a plate to the robot heading for the cafeteria.",
        },
        {
          type: "figure",
          image: img("drawing-station.webp", "Onshape isometric drawing of the station, base, container and latch arm", 1001, 711),
          caption: "Station, container and latch arm in Onshape. Drawings are undimensioned on purpose: the host robot's dimensions weren't provided.",
        },
        {
          type: "p",
          text: "The working prototype is the levelling sensor chain: a BMI160 IMU on I²C to an Arduino Uno, USB serial to a Raspberry Pi Zero 2 W, and a Python dashboard on a laptop showing tilt, a centre-of-mass map, live data, and a plain-language status pane.",
        },
        {
          type: "figure",
          image: img("prototype-imu.webp", "BMI160 IMU and Arduino Uno wired on a breadboard mounted in a white housing", 1119, 839),
          caption: "BMI160 and Arduino Uno on the breadboard.",
        },
        {
          type: "figure",
          image: img("monitoring-ui.webp", "Python monitoring dashboard with tilt viewer, balance and centre-of-mass map, live data and AI command center panes", 1400, 699),
          caption: "The monitoring dashboard: tilt viewer, balance map, live data, status pane.",
        },
      ],
    },
    {
      heading: "Key decisions",
      blocks: [
        {
          type: "list",
          items: [
            "Let gravity do the transfer. The robot parks under the station and the plates drop straight down, so there's no arm to build or calibrate.",
            "Dispense on load, not on a timer. The force sensor triggers the station when the stack reaches a set weight.",
            "A small model for a live loop. We tried qwen3:4b, qwen3:1.7b and qwen2.5:0.5b in Ollama for the status pane. The 4B model made the dashboard stutter; 0.5B kept it live. Speed mattered more than nicer wording.",
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        {
          type: "p",
          text: "One physical prototype and three simulations (force-sensor threshold, pulley and latch, IMU monitoring). From the simulated test runs:",
        },
        {
          type: "list",
          items: [
            "Stable up to 18 kg, unstable from about 20 kg. Safe limit set at 15 to 18 kg.",
            "Container transfer worked 4 times out of 5.",
            "Students placed a plate in 3 seconds on average.",
            "Minor wear showed after 30 load cycles.",
          ],
        },
        {
          type: "p",
          text: "Presented at the ES 1050 Design Showcase on 7 April 2026.",
        },
      ],
    },
    {
      heading: "What I'd do differently",
      blocks: [
        {
          type: "list",
          items: [
            "Add alignment guides or a funnel at the station. One transfer in five missed.",
            "Make the openings bigger. Placement was quick, but plates sometimes stacked badly.",
            "Get a real robot earlier. Speed, battery life and elevator entry couldn't be tested without one, so most constraints stayed unverified.",
          ],
        },
      ],
    },
  ],
};
