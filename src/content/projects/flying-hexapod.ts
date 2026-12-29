import type { Project } from "@/lib/types";

const project: Project = {
  slug: "flying-hexapod",
  tier: 1,
  title: "Can a hexapod fly?",
  oneLiner: "A simulation study of a six-legged robot that walks to a wall, folds its legs, flies over and walks on.",
  field: "Simulation study",
  year: "2026",
  credit: "Simulation only. Nothing here has been built.",
  lead: {
    kind: "video",
    src: "/media/flying-hexapod/lead.mp4",
    poster: "/media/flying-hexapod/lead.jpg",
    width: 1600,
    height: 900,
    alt: "Simulated hexapod with a propeller near each foot flying over a low wall",
  },
  stats: [
    { value: 6.9, decimals: 1, suffix: " min", label: "estimated hover time at sea level" },
    { value: 53, suffix: " min", label: "estimated crawling time on the same battery" },
    { value: 3.35, decimals: 2, suffix: " kg", label: "estimated weight, never checked on a scale" },
  ],
  chapters: [
    {
      heading: "Legs that double as propeller arms",
      paragraphs: [
        "A walking robot stops at the first wall it cannot climb. A drone clears the wall but cannot stay out for long. I wanted to know whether one machine could walk most of the way and fly only when it must.",
        "Adding six separate propeller arms would waste weight. In this design each leg carries a motor and a propeller near its foot. To fly, the legs lie flat and point all six propellers up. To walk, they fold back down.",
      ],
    },
    {
      heading: "Real parts, estimated weight",
      paragraphs: [
        "The first version used textbook efficiency figures and looked fine. I then replaced them with published test data for a real motor and 10-inch propeller, a real battery, and the speed limit of the actual servos. At sea level the propellers can lift 2.15 times the robot's weight. At 4,500 m, in thinner air, that falls to 1.36, which leaves little to spare.",
        "The total of 3.35 kg is an estimate from the 18-joint model and part lists. The robot has never been weighed, and every other number here depends on that one.",
      ],
    },
    {
      heading: "Walk, fold, fly, walk",
      paragraphs: [
        "In one continuous run the robot walks to a 45 cm wall, folds, climbs, crosses, lands, stands up and walks on. It does not fall, and it uses 1.8% of the battery. Flying is under a third of the time and more than four fifths of the energy.",
        "The hardest moment for the servos is not take-off. It is the fold, when the legs swing up and the body drops. The most loaded servo reaches 82% of the torque at which it would stall.",
      ],
      figures: [
        { kind: "image", src: "/media/flying-hexapod/path.png", width: 1601, height: 604, alt: "Side view of the robot's path: walking, rising straight up, crossing above a 45 cm wall and coming down on the other side", caption: "The path of the robot's centre over the wall." },
      ],
    },
    {
      heading: "The run where it flipped",
      paragraphs: [
        "With real motor data, my first speed test ran out of thrust and turned over. The controller was asking for height, balance and speed at once, and the motors could not give all three. I changed it to protect balance first, then height, and to speed up only with what is left.",
        "I also switched off one motor in flight. The robot still landed, but it tilted by 29 degrees and one leg servo reached its limit at touchdown. I would call that survivable in simulation, not safe.",
      ],
    },
    {
      heading: "My verdict: possible, not yet worth building",
      paragraphs: [
        "It can fly, but only in short hops, because the servos are dead weight in the air. The current robot has 24 servos, about 420 g more than the model, and that would make it worse. A flying version should be a separate, lighter robot, designed for it from the start.",
        "The study leaves out wind, motor heating and the way the legs disturb the air below the propellers. The controller also knows its exact position, which a real robot would not. The next useful step is cheap: weigh the robot and test one motor on a stand.",
      ],
    },
  ],
  links: [],
};

export default project;
