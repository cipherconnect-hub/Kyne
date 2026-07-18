"use client";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { HOME_FAQS } from "@/data/content";

export default function ServicesPage() {
  return (
    <>
      <div className="pt-32 lg:pt-40 bg-paper">
        <div className="content-wrap pb-16">
          <SectionHeader
            eyebrow="Advisory Services"
            heading="Expertise beyond the transaction."
            description="We view real estate as a critical component of your overall wealth strategy. Our services are designed to protect and grow your capital across the entire lifecycle of ownership."
            className="max-w-3xl"
          />
        </div>
      </div>

      <ServicesOverview />
      <Process />
      <Faq items={HOME_FAQS} />
      <CtaBlock showProof={true} />
    </>
  );
}
