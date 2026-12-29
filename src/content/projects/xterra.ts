import type { Project } from "@/lib/types";

const project: Project = {
  slug: "xterra",
  tier: 1,
  title: "Wheeled-legged sprinter",
  oneLiner: "A four-legged robot with wheels for feet learns to roll, bound and gallop in simulation, using only its sense of its own body.",
  field: "Reinforcement learning",
  year: "2026",
  credit: "Team project for the Inter IIT Tech Meet, on a problem set by xTerra Robotics.",
  lead: {
    kind: "video",
    src: "/media/xterra/lead.mp4",
    poster: "/media/xterra/lead.jpg",
    width: 1600,
    height: 900,
    alt: "Simulated four-legged robot with wheeled feet sprinting across flat ground",
  },
  stats: [
    { value: 16, label: "motors driven by the policy, 12 in the legs and 4 in the wheels" },
    { value: 50, label: "decisions every second" },
    { value: 0, label: "cameras, only joint sensors and an inertial sensor" },
  ],
  chapters: [
    {
      heading: "Wheels run out before legs do",
      paragraphs: [
        "The task was to cover 100 m as fast as possible, over mixed ground, without falling. The robot has wheels on the ends of its legs, so the easy answer is to stand still and roll. That works until the wheel motors reach their speed limit. Any speed beyond that has to come from the legs.",
        "The robot is also blind. It feels its joints and its own rotation, and nothing else. It cannot see a curb, a slippery patch or the weight on its back. It has to notice them through its body and react within a few hundredths of a second.",
      ],
    },
    {
      heading: "Specialists instead of one generalist",
      paragraphs: [
        "Our early single networks learned to trot or to gallop, but not both well. So we split the job. We trained specialist networks for different speeds and wrote a small set of fixed rules that picks between them from the commanded speed.",
        "Slow networks keep the robot rolling. One network covers the whole middle, from the first stepping gaits up to a gallop. A sprint group takes over at the top. Keeping the middle inside one network means there is no switch there to get wrong.",
      ],
      figures: [
        { kind: "video", src: "/media/xterra/rolling.mp4", poster: "/media/xterra/rolling.jpg", width: 1600, height: 900, alt: "The simulated robot rolling forward on its wheels", caption: "Low speed: the wheels do most of the work. Half speed." },
        { kind: "video", src: "/media/xterra/bound.mp4", poster: "/media/xterra/bound.jpg", width: 1600, height: 900, alt: "The simulated robot bounding, its left and right legs moving together", caption: "Middle speeds: the legs join in, left and right moving together. Half speed." },
        { kind: "video", src: "/media/xterra/gallop.mp4", poster: "/media/xterra/gallop.jpg", width: 1600, height: 900, alt: "The simulated robot galloping", caption: "High speed: a full gallop. Half speed." },
      ],
    },
    {
      heading: "Making the hand-over smooth",
      paragraphs: [
        "Switching networks in the middle of a stride can throw the robot on its face. Two things prevent most of that. The speed for switching up is higher than the speed for switching back down, so the controller does not flicker at the boundary. And for a fraction of a second both networks run while the output fades from one to the other.",
        "We also trained later stages from recorded hand-over moments, so a network practises in the awkward positions it will really inherit. Hard braking was the last weak spot. The body slows down later than the command does, so the slow networks can receive a robot that is still moving fast.",
      ],
      figures: [
        { kind: "video", src: "/media/xterra-method/handoff.mp4", poster: "/media/xterra-method/handoff.jpg", width: 1600, height: 900, alt: "Animation of control fading from one specialist network to another as speed changes", caption: "A concept drawing of the hand-over, not measured data." },
      ],
    },
    {
      heading: "Teaching legs before wheels",
      paragraphs: [
        "If the wheels are free from the first day, the policy leans on them and never learns to step. We began with the wheels locked, so the legs had to carry the body. Only then did we free the wheels, and after that we added one difficulty at a time: payloads, shoves, varied surfaces, higher speeds.",
        "Each stage started from an earlier one. When something broke, we knew which change had broken it. In training, the leg motors followed the torque curve measured on the real motor, so the policy could not learn a gait that the hardware has no strength for.",
      ],
    },
    {
      heading: "Ideas we dropped, and what is still open",
      paragraphs: [
        "We tried letting an oscillator set the rhythm of the legs. The knees hit their limits and the robot was slower. We tried a learned selector in place of our fixed rules. It kept part of the slower gait in every action, which capped the speed. Simple rules won.",
        "Everything here is simulation. Curbs still cause falls, and speed drops when the robot is loaded. Combining the middle networks into one helped in one set of tests but not in another, so I would not call that question settled.",
      ],
    },
  ],
  links: [],
};

export default project;
