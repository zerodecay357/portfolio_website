import type { Project } from "@/lib/types";

const project: Project = {
  slug: "vit-fpga",
  tier: 1,
  title: "Vision transformer in hardware",
  oneLiner: "A tiny image-recognition transformer written as a digital circuit, which needs 11.7 times fewer clock cycles after skipping needless work.",
  field: "Hardware for machine learning",
  year: "2026",
  credit: "Course project (COL861) by a team of three. This page covers my part, the digit-recognition transformer.",
  lead: {
    kind: "video",
    src: "/media/vit-fpga/lead.mp4",
    poster: "/media/vit-fpga/lead.jpg",
    width: 1600,
    height: 900,
    alt: "Animated chart of cycles per image falling from 58,000 to 4,953 as each improvement is added",
    caption: "Average clock cycles per image over 10,000 MNIST test images, from 58,000 down to 4,953.",
  },
  stats: [
    { value: 4953, from: 58000, label: "clock cycles per image, down from 58,000" },
    { value: 11.7, decimals: 1, suffix: "x", label: "fewer cycles than the one-multiplier version" },
    { value: 96.18, decimals: 2, suffix: "%", label: "accuracy on handwritten digits, mean of three training runs" },
    { value: 16, label: "multiplier blocks used on the chip" },
  ],
  chapters: [
    {
      heading: "A transformer small enough to see whole",
      paragraphs: [
        "The model reads a handwritten digit as 16 small patches and passes them through one transformer block. It has 3,388 parameters, stored as 8-bit integers. That is tiny, and that is the point. I could follow every number from the pixel to the answer.",
        "I wrote the whole path in SystemVerilog, including attention. The first version worked on one multiplication at a time and took 58,000 clock cycles per image. Working on eight at a time brought that to 9,512. After that, more hardware was the lazy answer, so I looked at the data.",
      ],
      figures: [
        { kind: "image", src: "/media/vit-fpga/fig-model.png", width: 1600, height: 500, alt: "Block diagram of the model: image, patches, linear layer, one attention and MLP block, mean pooling, and a final layer that picks the digit", caption: "The full model. Orange notes mark what was simplified for hardware." },
      ],
    },
    {
      heading: "Attention without the division",
      paragraphs: [
        "Attention normally uses softmax, which has to read a whole row of scores, find the largest, add them up and divide. In hardware that means a second pass over the data. With eight lanes it was 23% of the total time.",
        "I replaced it with a power of two for each score, capped at one, with one learned offset per attention head. In a circuit this is a subtraction, a small lookup table and a shift. It happens as each score is written, so the second pass disappears. Trained on the same schedule, it scored slightly higher than softmax in all three runs.",
      ],
    },
    {
      heading: "Most of a digit is blank paper",
      paragraphs: [
        "On average 6.9 of the 16 patches are completely empty, and only about a third of the 8-pixel groups contain any ink. So the circuit marks groups that are all zero and does not multiply them. It also remembers patches that were blank in the previous image and reuses their results exactly.",
        "Inside the network, 61% of values in the hidden layer were zero, but they were scattered, so whole groups were rarely empty. I added a training penalty that pushes zeros into groups of eight, the same width as the hardware. Accuracy held, and the circuit found far more to skip.",
      ],
      figures: [
        { kind: "video", src: "/media/vit-fpga/engine.mp4", poster: "/media/vit-fpga/engine.jpg", width: 1600, height: 900, alt: "Animation of eight multipliers feeding an adder tree that produces one sum", caption: "Eight multipliers feed a three-stage adder tree. The values shown are examples." },
      ],
    },
    {
      heading: "Checking the circuit against the model",
      paragraphs: [
        "A fast wrong answer is worthless, so I wrote a Python version that uses exactly the same integer arithmetic. The simulated circuit had to match it bit for bit, layer by layer. It did, on two short test sequences, including one built to break the blank-patch memory.",
        "New features kept breaking the 200 MHz timing target, because too much happened in one clock cycle at the end of each layer. Splitting that step into three stages fixed it for 12 extra cycles per image.",
      ],
      figures: [
        { kind: "image", src: "/media/vit-fpga/fig-datapath.png", width: 1600, height: 471, alt: "Block diagram of the circuit: control unit, eight-bank memory, weight memory, eight-multiplier engine and a three-stage write-back", caption: "The datapath. One engine is reused for every layer." },
      ],
    },
    {
      heading: "What did not work, and what I have not shown",
      paragraphs: [
        "I tried to raise accuracy by training the small model to copy a stronger network. It got worse in all three runs, 95.12% on average against 96.18%, and it left fewer zeros to skip, so I left it out.",
        "The timing and size come from the synthesis tool, not from a board. The design has not run on a physical chip. Part of the accuracy also comes from longer training with slightly shifted images, which has nothing to do with the hardware. The cycle count is a mean, because it changes with how much ink is on the page.",
      ],
    },
  ],
  links: [{ label: "Source code", href: "https://github.com/zerodecay357/attention-on--fpga" }],
};

export default project;
