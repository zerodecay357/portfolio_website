import type { Project } from "@/lib/types";

const project: Project = {
  slug: "notra",
  tier: 2,
  title: "Notra",
  oneLiner: "A desktop app that records a lecture and returns typeset notes, with a ranked list of what is likely to be in the exam.",
  field: "Software",
  year: "2026",
  chapters: [
    {
      heading: "From a recording to a PDF",
      paragraphs: [
        "Press record, let the lecture happen, press stop. Notra writes down what was said using Whisper, which runs on your own computer. A language model then turns the transcript into LaTeX notes with definitions, theorems, derivations and the questions students asked. A ranked section covers what is most likely to be examined.",
        "The audio never leaves the machine. Only the text goes to the model, through your own Claude or Gemini key.",
      ],
    },
    {
      heading: "One file to install",
      paragraphs: [
        "A tool like this usually needs Python, an audio converter and a LaTeX installation. Most people would stop there. I packed all of it into a single Linux file. The first run downloads the speech model and the LaTeX packages it needs, and after that they are kept on the machine. It works on 64-bit Intel and AMD computers. There is no ARM version yet.",
      ],
    },
  ],
  links: [
    { label: "Download", href: "https://github.com/zerodecay357/notra/releases" },
    { label: "Source code", href: "https://github.com/zerodecay357/notra" },
  ],
};

export default project;
