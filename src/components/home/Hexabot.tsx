import Button from "@/components/ui/Button";
import LineReveal from "@/components/motion/LineReveal";
import Unveil from "@/components/motion/Unveil";
import InViewVideo from "@/components/work/InViewVideo";
import ProjectRow from "./ProjectRow";
import { getProject } from "@/lib/projects";

export default function Hexabot() {
  const p = getProject("hexabot-v2")!;
  return (
    <section aria-labelledby="hexabot-title" className="scene">
      <div className="wrap">
        <LineReveal id="hexabot-title" lines={["Hexabot walks", "on a real floor"]} className="display t-section" />
        <p className="lede mt-6 max-w-[48ch]">{p.oneLiner}</p>
        <Button href="/projects/hexabot-v2" className="mt-7">
          Read about Hexabot
        </Button>
      </div>
      <Unveil className="mt-12 lg:mt-16">
        <InViewVideo media={p.lead!} />
      </Unveil>
      <div className="wrap mt-16 lg:mt-28">
        <ProjectRow slug="flying-hexapod" />
      </div>
    </section>
  );
}
