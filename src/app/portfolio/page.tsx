"use client";
import { CASE_STUDIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Stats } from "@/components/sections/Stats";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { formatCurrency, cn } from "@/lib/utils";

export default function PortfolioPage() {
  return (
    <>
      <div className="pt-32 lg:pt-40 bg-paper">
        <div className="content-wrap pb-24 border-b border-stone-light/30">
          <SectionHeader
            eyebrow="Case Studies"
            heading="Selected Transactions"
            description="A look behind the numbers. How we navigate complex negotiations, reposition stale listings, and facilitate discreet off-market acquisitions."
            className="max-w-3xl"
          />
        </div>
      </div>

      <section className="py-24 bg-paper">
        <div className="content-wrap flex flex-col gap-32">
          {CASE_STUDIES.map((study, index) => (
            <div
              key={study.slug}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center",
                index % 2 !== 0 && "lg:grid-flow-dense"
              )}
            >
              <div
                className={cn(
                  "relative aspect-[4/3] lg:aspect-[3/4] rounded-[var(--radius-xl)] overflow-hidden",
                  index % 2 !== 0 && "lg:col-start-2"
                )}
              >
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className={cn("flex flex-col", index % 2 !== 0 && "lg:col-start-1")}>
                <div className="text-stone text-sm uppercase tracking-widest mb-4">
                  {study.location}
                </div>
                <h2 className="font-display text-4xl text-ink mb-8">{study.title}</h2>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      The Challenge
                    </h4>
                    <p className="text-ink-soft leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-ink uppercase tracking-wider mb-2">
                      Our Approach
                    </h4>
                    <p className="text-ink-soft leading-relaxed">{study.approach}</p>
                  </div>
                  <div className="bg-paper-dim p-6 rounded-[var(--radius-lg)] border border-stone-light/50">
                    <h4 className="text-sm font-bold text-forest uppercase tracking-wider mb-2">
                      The Outcome
                    </h4>
                    <p className="text-ink leading-relaxed mb-6">{study.outcome}</p>
                    <div className="flex items-center gap-8 pt-6 border-t border-stone-light">
                      <div>
                        <div className="text-xs text-stone uppercase tracking-widest mb-1">
                          Closed Price
                        </div>
                        <div className="font-display text-2xl text-ink">
                          {formatCurrency(study.price)}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-stone uppercase tracking-widest mb-1">
                          Days on Market
                        </div>
                        <div className="font-display text-2xl text-ink">{study.daysOnMarket}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Stats />
      <CtaBlock />
    </>
  );
}
