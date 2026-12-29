import LineReveal from "@/components/motion/LineReveal";
import ProjectRow from "./ProjectRow";

export default function CaseStudies() {
  return (
    <section aria-labelledby="projects-title" className="wrap scene">
      <LineReveal id="projects-title" lines={["More projects"]} className="display t-section" />
      <div className="mt-12 lg:mt-20">
        <ProjectRow slug="vit-fpga" drawn />
        <ProjectRow slug="apportionment-manipulation" drawn />
        <ProjectRow slug="kfs-synth" drawn />
      </div>
    </section>
  );
}
