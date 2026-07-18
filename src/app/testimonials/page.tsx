"use client";
import { TESTIMONIALS } from "@/data/content";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Stats } from "@/components/sections/Stats";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { Quote } from "lucide-react";

export default function TestimonialsPage() {
  return (
    <>
      <div className="pt-32 lg:pt-40 bg-paper">
        <div className="content-wrap pb-24">
          <SectionHeader
            eyebrow="Client Relationships"
            heading="In their own words."
            description="Our business is built almost entirely on referrals. Read what past clients have to say about our advisory approach and the results we deliver."
            className="max-w-3xl mb-16"
          />

          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, i) => (
              <div key={i} className="break-inside-avoid">
                <div className="bg-paper-dim rounded-[var(--radius-xl)] p-8 border border-stone-light/50 shadow-sm hover:border-forest/20 transition-colors">
                  <Quote className="w-8 h-8 text-brass/30 mb-6" />
                  <blockquote className="font-display text-xl lg:text-2xl text-ink leading-relaxed mb-8">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div>
                    <div className="font-medium text-ink">{item.name}</div>
                    <div className="text-stone text-sm">{item.context}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Stats />
      <CtaBlock />
    </>
  );
}
