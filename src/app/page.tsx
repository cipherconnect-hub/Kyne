"use client";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Awards } from "@/components/sections/Awards";
import { Faq } from "@/components/sections/Faq";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { HOME_FAQS } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <AboutPreview />
      <ServicesOverview />
      <WhyChooseUs />
      <Process />
      <Stats />
      <Testimonials />
      <Awards />
      <Faq items={HOME_FAQS} />
      <CtaBlock />
    </>
  );
}
