import type { Metadata } from "next";
import LineReveal from "@/components/motion/LineReveal";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | Shivanshu Aryan",
};

export default function NotFound() {
  return (
    <section className="wrap pb-32 pt-20 lg:pb-48 lg:pt-28">
      <LineReveal as="h1" lines={["Nothing at", "this address"]} className="display text-[clamp(3rem,11vw,10rem)]" />
      <p className="lede mt-10 max-w-[40ch]">
        The page may have moved, or the link has a typo. Every project is listed on the home page.
      </p>
      <Button href="/" className="mt-10">
        Go to the home page
      </Button>
    </section>
  );
}
