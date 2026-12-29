import Button from "@/components/ui/Button";
import LineReveal from "@/components/motion/LineReveal";
import Unveil from "@/components/motion/Unveil";
import InViewVideo from "@/components/work/InViewVideo";
import { getProject } from "@/lib/projects";

export default function Hexabot() {
  const p = getProject("hexabot-v2")!;
  return (
    <section aria-labelledby="hexabot-title" className="scene">
      <div className="wrap">
        <LineReveal id="hexabot-title" lines={["The one that walks", "on a real floor"]} className="display t-section" />
      </div>
      <Unveil className="mt-12 lg:mt-20">
        <InViewVideo media={p.lead!} />
      </Unveil>
      <div className="wrap mt-10 flex flex-col items-start gap-8 lg:ml-auto lg:mr-0 lg:w-1/2">
        <p className="lede max-w-[40ch]">{p.oneLiner}</p>
        <Button href="/projects/hexabot-v2">Read about Hexabot</Button>
      </div>
    </section>
  );
}
