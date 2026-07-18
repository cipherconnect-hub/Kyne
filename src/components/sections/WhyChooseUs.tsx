"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { fadeUp, staggerContainer, revealViewport } from "@/lib/motion";

const REASONS = [
  {
    number: "01",
    title: "Data before intuition",
    description: "Every recommendation we make is backed by current market data, recent comparables, and quantitative analysis — not gut feeling or a number designed to win your listing.",
  },
  {
    number: "02",
    title: "Radical discretion",
    description: "We understand that buying or selling a significant property is deeply personal. We treat your information, timeline, and motivations with absolute confidentiality.",
  },
  {
    number: "03",
    title: "No conflicting interests",
    description: "We represent one party per transaction. We will never put our commission above your outcome, and we'll tell you when not to buy or sell if the timing isn't right.",
  },
  {
    number: "04",
    title: "Deep local network",
    description: "After eleven years in this market, we have relationships with every serious buyer, seller, and developer in the Lowcountry — many transactions never reach the public market.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-ink-800 text-white overflow-hidden">
      <div className="content-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <SectionHeader
                eyebrow="Why Kynehouse"
                heading={<span className="text-white">The standard we hold ourselves to.</span>}
                description={<span className="text-stone/70">Most clients come through referral. We think this explains why.</span>}
              />
            </div>
          </div>

          <motion.div
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8"
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
          >
            {REASONS.map((reason) => (
              <motion.div
                key={reason.number}
                variants={fadeUp}
                className="border border-white/10 rounded-[var(--radius-xl)] p-8 hover:border-brass/30 transition-colors"
              >
                <div className="font-utility text-xs text-brass tracking-[0.2em] mb-5">
                  {reason.number}
                </div>
                <h3 className="font-display text-xl text-white mb-3">{reason.title}</h3>
                <p className="text-stone/70 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
