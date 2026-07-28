import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <Reveal>
      <dl className="grid grid-cols-2 gap-6 border-y border-zinc-200 py-10 sm:grid-cols-4 dark:border-zinc-800">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <dd className="text-gradient text-3xl font-bold sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </dd>
            <dt className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
