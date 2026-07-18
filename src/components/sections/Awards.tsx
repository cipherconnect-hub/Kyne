"use client";
import { AWARDS } from "@/data/content";

export function Awards() {
  return (
    <section className="py-16 bg-paper-dim border-y border-stone-light/40">
      <div className="content-wrap">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-7 h-[1px] bg-brass/60" />
          <span className="text-brass font-medium tracking-[0.18em] uppercase text-[11px]">
            Recognition
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {AWARDS.map((award) => (
            <div key={award.name} className="flex flex-col gap-1">
              <div className="text-xs text-stone uppercase tracking-widest mb-1">{award.year}</div>
              <div className="font-display text-lg text-ink leading-snug">{award.name}</div>
              <div className="text-stone text-xs">{award.issuer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
