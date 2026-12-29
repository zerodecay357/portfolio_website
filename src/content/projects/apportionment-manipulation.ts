import type { Project } from "@/lib/types";

const project: Project = {
  slug: "apportionment-manipulation",
  tier: 1,
  title: "Splitting states for seats",
  oneLiner: "If states can split themselves to win more seats, Hamilton's method of sharing them out ends up giving exactly Jefferson's result.",
  field: "Game theory",
  year: "2026",
  credit: "With Anish Daruka, for COL8184 under Prof. Rohit Vaish.",
  lead: {
    kind: "video",
    src: "/media/apportionment-manipulation/lead.mp4",
    poster: "/media/apportionment-manipulation/lead.jpg",
    width: 1600,
    height: 900,
    alt: "Animation of a state splitting in half and gaining a seat",
    caption: "Made-up populations of 330, 245 and 225 share eight seats. Splitting the largest state in half changes 3, 3, 2 to 4, 2, 2.",
  },
  stats: [
    { value: 15, label: "of India's 35 states and territories change seats in our 2011 census example" },
    { value: 7, label: "large states gain, while 8 smaller ones lose" },
    { value: 78, label: "pieces Uttar Pradesh would need to secure its two extra seats" },
  ],
  chapters: [
    {
      heading: "A fair rule with a loose thread",
      paragraphs: [
        "A parliament has a fixed number of seats, and populations never divide evenly. Hamilton's method gives each state the whole part of its share, then hands the leftover seats to the largest remainders. It is easy to explain, and every state ends up within one seat of its exact share.",
        "But remainders can be manufactured. Take ten seats and two states with shares of 8.2 and 1.8. Hamilton gives 8 and 2. If the larger state splits into nine equal pieces, each has a remainder of about 0.91, and it walks away with nine seats. Parties in Hong Kong have split their lists to exploit the same rule.",
      ],
    },
    {
      heading: "When everyone splits, the rule changes",
      paragraphs: [
        "We asked what happens when every state is free to do this. The answer is clean. In every equilibrium each state gets exactly the seats that Jefferson's method would have given it, as long as that method has no tie for the last seat. That is a different rule, known for favouring large states.",
        "The proof rests on one guarantee. There is a threshold size such that every piece at least that large wins a seat, whatever the others do. Each state can secure its Jefferson count this way, and those counts already add up to the whole house. Nobody can get more, and the order of moves does not matter.",
      ],
    },
    {
      heading: "Common, but rarely cheap",
      paragraphs: [
        "We generated 5,000 random countries for each setting. With five states, someone gains by splitting in 39% to 76% of cases. With fifteen or more it is at least 83%. A larger parliament does not remove the incentive.",
        "The price is the number of pieces. A typical gain takes between 12 and 19 of them, depending on how unequal the states are. Splitting is easy on paper. Dividing a real state into dozens of units is not.",
      ],
      figures: [
        { kind: "image", src: "/media/apportionment-manipulation/fig-frequency.png", width: 1139, height: 465, alt: "Three line charts showing the share of random instances where some state gains, roughly flat as the house grows and rising with the number of states", caption: "How often at least one state gains. H is the number of seats and n the number of states." },
        { kind: "image", src: "/media/apportionment-manipulation/fig-fragments.png", width: 1129, height: 444, alt: "Three histograms of the fewest pieces needed to secure a gain, mostly between 10 and 30", caption: "The fewest pieces needed to secure a gain, with 100 seats and ten states." },
      ],
    },
    {
      heading: "India as a worked example",
      paragraphs: [
        "With 543 seats and the 2011 census, 15 of 35 states and territories would change seats. Uttar Pradesh gains two. Maharashtra, Bihar, West Bengal, Andhra Pradesh, Tamil Nadu and Karnataka gain one each. Eight smaller units lose one, and for four of them it was their only seat.",
        "This is an illustration, not a forecast. The real Lok Sabha uses the 1971 census and guarantees small units a seat. Our model has neither.",
      ],
    },
    {
      heading: "Auditing our own report",
      paragraphs: [
        "After the course ended we went back through our report and found real mistakes. We had claimed that the equilibrium strategy was unique. Only the seat counts are. One statement about two states was false as written, and our table for India mixed census years.",
        "We rewrote the proofs, recomputed every number with a single reproducible script, and listed each correction in an appendix. The result survived. Several of the reasons we first gave for it did not, and finding that out ourselves taught me more than the first version did.",
      ],
    },
  ],
  links: [
    { label: "Code and simulations", href: "https://github.com/zerodecay357/COL8184_stratergic_manip_under_hamilton." },
    { label: "Prof. Rohit Vaish", href: "https://rohitvaish.in/" },
  ],
};

export default project;
