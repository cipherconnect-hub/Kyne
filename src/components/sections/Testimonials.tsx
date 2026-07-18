"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { SectionHeader } from "./SectionHeader";
import { Button } from "@/components/ui/brand-button";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 bg-paper">
      <div className="content-wrap">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <SectionHeader
            eyebrow="Client Relationships"
            heading="In their own words."
            className="max-w-xl"
          />
          <div className="flex gap-2 shrink-0">
            <Button
              variant="secondary"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full w-10 h-10 border-stone-light text-ink hover:border-forest"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={scrollNext}
              className="rounded-full w-10 h-10 border-stone-light text-ink hover:border-forest"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {TESTIMONIALS.map((item, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-6">
                <div className="bg-paper-dim rounded-[var(--radius-xl)] p-8 md:p-10 border border-stone-light/50 h-full flex flex-col">
                  <Quote className="w-8 h-8 text-brass/30 mb-6 shrink-0" />
                  <blockquote className="font-display text-xl lg:text-2xl text-ink leading-relaxed flex-1 mb-8">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div>
                    <div className="font-medium text-ink text-sm">{item.name}</div>
                    <div className="text-stone text-xs mt-0.5">{item.context}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${i === selectedIndex ? "bg-forest" : "bg-stone-light"}`}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
