"use client";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/content";
import { SectionHeader } from "./SectionHeader";
import { fadeUp, staggerContainer, revealViewport } from "@/lib/motion";

export function Process() {
  return (
    <section className="py-24 bg-paper-dim">
      <div className="content-wrap">
        <SectionHeader
          eyebrow="How We Work"
          heading="A deliberate process."
          description="No surprises, no pressure — just a clear sequence from first conversation to closed transaction."
          className="mb-16 max-w-2xl"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {PROCESS_STEPS.map((step, index) => (
            <motion.div key={step.step} variants={fadeUp} className="relative">
              {index < PROCESS_STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full h-[1px] bg-stone-light/60 -translate-y-1/2 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full border-2 border-brass/40 flex items-center justify-center mb-6 bg-paper">
                  <span className="font-utility text-xs text-brass tracking-wider">{step.step}</span>
                </div>
                <h3 className="font-display text-xl text-ink mb-3">{step.title}</h3>
                <p className="text-ink-soft text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
