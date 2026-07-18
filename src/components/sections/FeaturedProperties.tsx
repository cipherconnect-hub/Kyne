"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FEATURED_PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SectionHeader } from "./SectionHeader";
import { staggerContainer, fadeUp, revealViewport } from "@/lib/motion";
import { Button } from "@/components/ui/brand-button";

export function FeaturedProperties() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    breakpoints: { "(min-width: 1024px)": { active: false } },
  });
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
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
            eyebrow="Current Listings"
            heading="Properties worth a second look."
            className="max-w-2xl"
          />
          <div className="hidden md:flex gap-2">
            <Button asChild variant="ghost" className="text-forest hover:bg-forest/5">
              <Link href="/properties">View all properties →</Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden lg:overflow-visible" ref={emblaRef}>
            <motion.div
              className="flex -ml-4 lg:grid lg:grid-cols-4 lg:ml-0 gap-y-12 lg:gap-6"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
            >
              {FEATURED_PROPERTIES.map((property) => (
                <motion.div
                  key={property.slug}
                  className="flex-[0_0_85%] sm:flex-[0_0_45%] pl-4 lg:pl-0"
                  variants={fadeUp}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-between items-center mt-8 lg:hidden">
            <Button asChild variant="ghost" className="text-forest pl-0 hover:bg-transparent">
              <Link href="/properties">View all properties →</Link>
            </Button>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={scrollPrev}
                disabled={!prevBtnEnabled}
                className="rounded-full w-10 h-10 border-stone-light text-ink hover:border-forest"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={scrollNext}
                disabled={!nextBtnEnabled}
                className="rounded-full w-10 h-10 border-stone-light text-ink hover:border-forest"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
