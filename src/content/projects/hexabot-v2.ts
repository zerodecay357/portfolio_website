import type { Project } from "@/lib/types";

const project: Project = {
  slug: "hexabot-v2",
  tier: 1,
  title: "Hexabot",
  oneLiner: "A low-cost six-legged robot that walks on hand-designed gaits today, while a learned walking policy is trained in simulation.",
  field: "Legged robotics",
  year: "2026",
  credit: "Robotics Club, IIT Delhi. I am the Project Lead. The mechanical design and power board are by my teammates.",
  lead: {
    kind: "video",
    src: "/media/hexabot-v2/walk.mp4",
    poster: "/media/hexabot-v2/walk.jpg",
    width: 1600,
    height: 900,
    alt: "The real six-legged robot walking across a floor",
  },
  threeD: "hexapod",
  stats: [
    { value: 24, label: "servos on the robot today" },
    { value: 18, label: "joints in the simulated model and the trained policy" },
    { value: 10, label: "gaits in the library" },
  ],
  chapters: [
    {
      heading: "Two robots, one name",
      paragraphs: [
        "The robot on the floor has 24 servos. The robot in the simulator has 18, three per leg, because the hardware was upgraded after the model was made. The gait library, the training code and the learned policy all describe the 18-joint version.",
        "I say this first because it is easy to blur. The video shows real hardware walking on hand-designed gaits, sent from a laptop over Bluetooth. The learned policy has only walked in simulation. Bringing the model up to 24 joints and training again is the next real step.",
      ],
    },
    {
      heading: "Ten gaits from one small table",
      paragraphs: [
        "Each foot follows the same loop: a curved swing through the air, then a straight push along the ground. Inverse kinematics turns each foot position into joint angles, using closed-form equations for a leg with links of 74, 49 and 92.4 mm.",
        "A gait is then only two things: when each leg starts its loop, and how long it stays on the ground. Change those numbers and the same code walks as a tripod, a wave or a tetrapod. Walking backwards means reading the same path in reverse.",
      ],
      figures: [
        { kind: "video", src: "/media/hexabot-v2/gaits.mp4", poster: "/media/hexabot-v2/gaits.jpg", width: 1600, height: 900, alt: "Simulated hexapod walking with a tripod, a tetrapod and a ripple gait in turn", caption: "Tripod, tetrapod and ripple gaits in simulation, on the older 18-joint model." },
      ],
    },
    {
      heading: "What the bench taught us",
      paragraphs: [
        "The first firmware passed degrees to functions that expect radians, so the legs went to the wrong places with full confidence. Another bug read one step past the end of the foot path. Servos were also commanded one after another, so the joints of a leg did not move together. Sending all targets in one message fixed that.",
        "Power was the other lesson. Many servos starting together can pull the supply down, so the team designed a board that feeds the servos and the controller separately.",
      ],
      figures: [
        { kind: "image", src: "/media/hexabot-v2/fig-power-board.png", width: 1600, height: 986, alt: "3D render of the power distribution board with green screw terminals on a dark blue board", caption: "Render of the power board, designed by two teammates." },
      ],
    },
    {
      heading: "Falling for 150,000 steps",
      paragraphs: [
        "I trained a policy with PPO in PyBullet. It learned to stand first, then to walk. For the first 150,000 steps of walking it fell almost at once. By 200,000 it stayed up for the full 1,000 steps but still scored below zero. At 450,000 the score jumped, and it was still climbing at the last check, at 550,000.",
        "Turning, rough ground and sidestepping are written as later stages of the curriculum. They have not been trained yet.",
      ],
    },
    {
      heading: "Why the policy is not on the robot",
      paragraphs: [
        "The simulated servos are allowed 6 N m of torque. The real ones stall near 1.67. A policy trained that way can rely on strength the robot does not have. The simulator also hands the policy its orientation and foot contacts, and the real robot has no inertial sensor or foot sensors yet.",
        "So the order of work is clear: measure the servos, correct the model, add the missing sensing, and only then move the policy across. I would rather show that list than a transfer that did not happen.",
      ],
    },
  ],
  links: [{ label: "Hardware repository", href: "https://github.com/zerodecay357/HexaBot_v1" }],
};

export default project;
