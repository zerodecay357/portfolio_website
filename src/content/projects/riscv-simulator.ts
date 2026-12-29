import type { Project } from "@/lib/types";

const project: Project = {
  slug: "riscv-simulator",
  tier: 2,
  title: "Out-of-order processor",
  oneLiner: "A C++ simulator of a processor that runs instructions early and out of order, yet always looks as if it ran them in order.",
  field: "Computer architecture",
  year: "2026",
  credit: "Course project (COL216).",
  stats: [
    { value: 21, label: "instructions supported" },
    { value: 6, label: "kinds of execution unit" },
  ],
  chapters: [
    {
      heading: "Run early, commit in order",
      paragraphs: [
        "A modern processor does not wait for slow instructions. It starts whatever is ready and sorts out the order later. This simulator does the same for a 32-bit RISC-V core, using Tomasulo's algorithm. Registers are renamed so that unrelated instructions stop blocking each other, and results are broadcast to whoever is waiting for them.",
        "Registers and memory change only at the last step, which happens strictly in program order. Nothing that runs early can leak out before its turn.",
      ],
    },
    {
      heading: "The hard part is being wrong",
      paragraphs: [
        "The processor guesses which way each branch will go, using a small counter for every branch. If the guess is wrong, everything after it is thrown away. Errors such as dividing by zero must wait too. If an instruction fails but sits behind a wrong guess, it never really happened, and the machine must not stop for it.",
      ],
    },
  ],
  links: [{ label: "Source code", href: "https://github.com/zerodecay357/OutOfOrderProcessorDesign" }],
};

export default project;
