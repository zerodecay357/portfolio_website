import Hero from "@/components/home/Hero";
import Gaits from "@/components/home/Gaits";
import Hexabot from "@/components/home/Hexabot";
import CaseStudies from "@/components/home/CaseStudies";
import ShortWork from "@/components/home/ShortWork";
import About from "@/components/home/About";

export default function Home() {
  return (
    <>
      <Hero />
      <Gaits />
      <Hexabot />
      <CaseStudies />
      <ShortWork />
      <About />
    </>
  );
}
