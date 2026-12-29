import type { Project } from "@/lib/types";

const project: Project = {
  slug: "kfs-synth",
  tier: 1,
  title: "Real or fake, on camera",
  oneLiner: "A vision system for Robocon that learns game blocks from rendered images, then needs only a few real photos to read them.",
  field: "Computer vision",
  year: "2026",
  credit: "Individual work for the Robotics Club's DD Robocon 2026 team.",
  lead: {
    kind: "video",
    src: "/media/kfs-synth/lead.mp4",
    poster: "/media/kfs-synth/lead.jpg",
    width: 1600,
    height: 900,
    alt: "Animation of rendered and real examples of three signs moving into matching groups",
    caption: "How rendered and real examples are brought together. Point positions are illustrative, and 3 of the 15 signs are shown.",
  },
  stats: [
    { value: 98, from: 51.7, decimals: 1, suffix: "%", label: "of signs identified on held-out real photos, up from 51.7%" },
    { value: 92.7, from: 77.8, decimals: 1, suffix: "%", label: "of blocks judged real or fake correctly, up from 77.8%" },
    { value: 8, label: "real photos of each sign added as references" },
  ],
  chapters: [
    {
      heading: "Two blocks that look almost alike",
      paragraphs: [
        "In the 2026 Robocon game, robots handle foam cubes marked with ancient Chinese characters. A real block carries one of 15 oracle bone signs. A fake carries a similar sign in seal script. The robot has to find the cube, decide whether it is real, and read which sign it shows.",
        "The two mistakes do not cost the same. Skipping a real block loses time. Picking up a fake one is a wrong move in the match. So a system that hesitates before saying yes is better than one that is right equally often on both.",
      ],
    },
    {
      heading: "Rendering the photos we did not have",
      paragraphs: [
        "We had a few hundred real photos, far too few to train a network from nothing. So I wrote a Blender script that builds a cube, applies a sign, and photographs it from random angles under random light. Every image comes with a perfect label for free.",
        "I did not train the vision network itself. DINOv2, a large pretrained model, turns each picture into a list of numbers, and similar pictures get similar lists. My part starts after that, in how those lists are compared.",
      ],
      figures: [
        { kind: "image", src: "/media/kfs-synth/fig-renders.webp", width: 1596, height: 532, alt: "Twelve rendered images of red and blue cubes with black signs, seen from different angles and in different light", caption: "Rendered training images. The top row is real, the bottom row is fake." },
      ],
    },
    {
      heading: "The gap between renders and reality",
      paragraphs: [
        "With only rendered examples, the system identified 63.8% of signs on new renders and 51.7% on real photos. That drop is the honest cost of synthetic data.",
        "Adding a few real photos of each sign as references raised it to 82.3%. Then I stopped comparing raw lists. I shifted the statistics of the rendered examples to match the real ones, kept the 128 most useful directions, and fitted a simple linear classifier. That reached 98.0% on held-out real photos.",
      ],
    },
    {
      heading: "Asking a better question about fakes",
      paragraphs: [
        "My first test for a fake was a threshold: if the block is not similar enough to any real one, reject it. It was right 77.8% of the time. Fakes are designed to look similar, so distance from the real ones says little.",
        "The better question is which side it is closer to. I gave the system examples of fakes too and let the nearest neighbours vote. Accuracy rose to 92.7%. It now rejects 96.1% of fakes and accepts 89.1% of real blocks, which is the right way round for this game.",
      ],
    },
    {
      heading: "Where it still falls short",
      paragraphs: [
        "The real test set is small: 147 real photos and 155 fakes. With the earlier method a few signs did much worse than the rest, and the weakest one is still at 90% with the final classifier. I would want photos from a different hall and a different camera before trusting the last few percent.",
        "I also exported the vision network to a faster format, so that the system can run live from a webcam on a laptop or on a small onboard computer.",
      ],
    },
  ],
  links: [
    { label: "Source code", href: "https://github.com/zerodecay357/kfs_detection_pipeline_robocon26" },
    { label: "Game rulebook (PDF)", href: "/docs/ABU-Robocon-2026-Rulebook.pdf" },
  ],
};

export default project;
