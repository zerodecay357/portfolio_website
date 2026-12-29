import Image from "next/image";
import LineReveal from "@/components/motion/LineReveal";
import Unveil from "@/components/motion/Unveil";
import { about, record } from "@/lib/profile";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap scene">
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Unveil className="lg:sticky lg:top-24">
          <Image
            src="/portrait/zero-portrait-photo.jpg"
            alt="Shivanshu Aryan in glasses, a white shirt and a dark tie"
            width={700}
            height={859}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-auto w-full"
          />
          </Unveil>
        </div>
        <div className="lg:col-span-7">
          <LineReveal id="about-title" lines={["Why the range,", "not the niche"]} className="display t-section" />
          <div className="mt-10 max-w-[62ch] space-y-6">
            {about.map((p, i) => (
              <p key={i} className={i === 0 ? "lede" : "text-[18px] text-soft"}>
                {p}
              </p>
            ))}
          </div>
          <h3 className="title mt-20 text-[clamp(1.75rem,3vw,2.6rem)]">Record</h3>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {record.map((r) => (
              <div key={r.title}>
                <dt className="flex min-h-11 items-center font-semibold">
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                      <span className="link">{r.title}</span>
                    </a>
                  ) : (
                    r.title
                  )}
                </dt>
                <dd className="text-[16px] text-soft">{r.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
