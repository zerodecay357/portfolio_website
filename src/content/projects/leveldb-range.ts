import type { Project } from "@/lib/types";

const project: Project = {
  slug: "leveldb-range",
  tier: 2,
  title: "Range operations for LevelDB",
  oneLiner: "Two new operations for Google's LevelDB storage engine: read a whole range of keys, or delete one in a single step.",
  field: "Databases",
  year: "2026",
  credit: "Course project (COP290).",
  chapters: [
    {
      heading: "Deleting without erasing",
      paragraphs: [
        "LevelDB can read, write or delete one key at a time. I added Scan, which returns every pair in a range, and DeleteRange, which removes them. Scan builds on the engine's own iterator, so it sees the same consistent view as any other read.",
        "Deleting is harder, because LevelDB never edits its files in place. DeleteRange takes a snapshot, finds every key that exists at that moment, and writes all the delete markers in one batch. Other readers see all of the deletions or none of them.",
      ],
    },
    {
      heading: "The gap I left open",
      paragraphs: [
        "A key that is inserted after the snapshot but before the batch is written will survive. Closing that gap needs range locks or a new kind of delete marker in the file format, and both are deep changes to the engine. I also added a way to force a full compaction, so that the deleted space can be reclaimed.",
      ],
    },
  ],
  links: [],
};

export default project;
