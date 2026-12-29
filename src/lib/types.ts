export type Media = {
  kind: "video" | "image";
  src: string;
  /** First frame, required for video */
  poster?: string;
  width: number;
  height: number;
  /** What it shows, for people who cannot see it */
  alt: string;
  /** Optional visible caption, plain and factual */
  caption?: string;
};

export type Project = {
  slug: string;
  /** 1: full case study. 2: short write-up. */
  tier: 1 | 2;
  /** Short display title, 1 to 5 words */
  title: string;
  /** One sentence, 25 words at most, readable by a non-specialist */
  oneLiner: string;
  field: string;
  year: string;
  /** Who did it: "Team project", "With Anish Daruka", ... */
  credit?: string;
  lead?: Media;
  /** Orbitable 3D scene shown in the case study */
  threeD?: "hexapod" | "lidar-map";
  /** 2 to 4 real, sourced numbers. `from` animates the change. */
  stats?: { value: number; from?: number; decimals?: number; prefix?: string; suffix?: string; label: string }[];
  /** Ordered story. Each chapter may carry figures shown after its text. */
  chapters: { heading: string; paragraphs: string[]; figures?: Media[] }[];
  links: { label: string; href: string }[];
};

export type Build = { title: string; oneLiner: string; field: string; href?: string };
