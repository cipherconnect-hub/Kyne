"use client";
import { motion } from "framer-motion";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { Awards } from "@/components/sections/Awards";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { fadeUp } from "@/lib/motion";

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 lg:pt-40 h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80&auto=format&fit=crop"
          alt="Charleston architecture"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative z-10 content-wrap text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <SectionHeader
              eyebrow="Our Story"
              heading={<span className="text-white">A standard of excellence.</span>}
              description={
                <span className="text-stone-light">
                  Built on discretion, driven by data, focused entirely on your outcomes.
                </span>
              }
              align="center"
            />
          </motion.div>
        </div>
      </section>

      <AboutPreview />
      <Stats />
      <Process />
      <Awards />
      <CtaBlock showProof={true} />
    </>
  );
}
