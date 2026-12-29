import type { Project } from "@/lib/types";

const project: Project = {
  slug: "qube-quant-strategy",
  tier: 2,
  title: "Long-short equity strategy",
  oneLiner: "A daily trading strategy for US stocks, built in Qube Research & Technologies' student academy and run live for ten days.",
  field: "Quantitative finance",
  year: "2026",
  credit: "QRT Academy, after our team placed in the top 12 of the QRT Quant Challenge 2026.",
  stats: [
    { value: 2500, label: "US stocks in the universe" },
    { value: 10, label: "days live" },
    { value: 21, prefix: "$", suffix: "K", label: "profit over those ten days" },
  ],
  chapters: [
    {
      heading: "Betting on differences, not direction",
      paragraphs: [
        "Every day the strategy ranks about 2,500 US stocks using price and volume signals. It buys the ones it likes and sells short the ones it does not, in equal amounts, so a rise or fall of the whole market should mostly cancel out. It draws on about 30 signals in several families, and favours those that were steady from year to year and did not repeat each other.",
        "I compared a simple weighted blend, an optimiser and a LightGBM model on the same backtest. Position sizes and daily trading are capped, so that no single stock can dominate.",
      ],
    },
    {
      heading: "Not fooling myself",
      paragraphs: [
        "The easiest way to get a beautiful backtest is to let tomorrow's data leak into today. The model is always trained on the past and tested on later data, with a gap of 25 days between the two. I also wrote the portfolio code twice, once as a plain loop and once in fast matrix form, to check that both gave the same result.",
        "Ten live days made a profit, but ten days is far too short to prove skill. I trust the process more than the number.",
      ],
    },
  ],
  links: [],
};

export default project;
