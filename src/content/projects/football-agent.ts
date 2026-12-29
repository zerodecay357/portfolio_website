import type { Project } from "@/lib/types";

const project: Project = {
  slug: "football-agent",
  tier: 2,
  title: "Five-a-side football agent",
  oneLiner: "Five simulated footballers who never talk to each other, yet agree on who chases, who blocks and who waits for the pass.",
  field: "Artificial intelligence",
  year: "2026",
  credit: "With Abhishek Jain, for COL333.",
  chapters: [
    {
      heading: "Every pass is a race",
      paragraphs: [
        "The agent treats each pass, dribble or shot as a race: who reaches the ball first, us or them? That gives a chance of success. It weighs what we gain if we win the ball against what we lose if we do not, then looks one kick further for the best few options. The search can stop at any moment and return its best answer so far, which matters when thinking time is limited.",
      ],
    },
    {
      heading: "Teamwork without talking",
      paragraphs: [
        "The players do not send messages. Instead, each one runs the same calculation on the same view of the pitch, so all of them reach the same plan and each knows its own part. When defending, one chases, one blocks, one guards the goal and the rest mark.",
        "We kept a change only if it won in repeated test matches. The surprise was that a more accurate model of the race played worse. It made the team cautious, and a cautious team holds the ball until it loses it. Our weak spot is still losing the ball near our own goal.",
      ],
    },
  ],
  links: [],
};

export default project;
