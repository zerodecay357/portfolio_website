import CountTo from "@/components/motion/CountTo";
import type { Project } from "@/lib/types";

type Stat = NonNullable<Project["stats"]>[number];

function Value({ stat }: { stat: Stat }) {
  return (
    <CountTo from={stat.from} to={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} duration={2.2} />
  );
}

/** The first number is the headline; the rest support it. */
export default function Stats({ stats }: { stats: Stat[] }) {
  const [first, ...rest] = stats;
  return (
    <dl aria-label="Key numbers" className="wrap scene grid gap-y-14 lg:grid-cols-12 lg:items-end lg:gap-x-12">
      <div className="flex flex-col-reverse lg:col-span-7">
        <dt className="mt-4 max-w-[36ch] text-[18px] text-soft">{first.label}</dt>
        <dd className="display text-[clamp(4.5rem,15vw,14rem)] text-green">
          <Value stat={first} />
        </dd>
      </div>
      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:col-span-5">
          {rest.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[24ch] text-[16px] leading-snug text-soft">{s.label}</dt>
              <dd className="display text-[clamp(2.4rem,4.6vw,4.5rem)]">
                <Value stat={s} />
              </dd>
            </div>
          ))}
        </div>
      )}
    </dl>
  );
}
