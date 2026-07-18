"use client";
import { STATS } from "@/data/content";
import { StatCounter } from "@/components/ui/StatCounter";

export function Stats() {
  return (
    <section className="py-20 bg-ink-900">
      <div className="content-wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <div className="font-display text-4xl lg:text-5xl text-white mb-2">
                <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-stone text-xs uppercase tracking-[0.18em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
