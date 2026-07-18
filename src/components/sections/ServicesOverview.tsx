"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeader } from "./SectionHeader";
import { fadeUp, staggerContainer, revealViewport } from "@/lib/motion";
import { ArrowRight } from "lucide-react";

export function ServicesOverview() {
  return (
    <section className="py-24 bg-paper">
      <div className="content-wrap">
        <SectionHeader
          eyebrow="Our Services"
          heading="Expertise across the entire lifecycle."
          description="From initial acquisition strategy to portfolio disposition, we provide guidance at every stage of ownership."
          className="mb-16"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {/* Main Large Card */}
          <motion.div variants={fadeUp} className="lg:col-span-2 group">
            <Link href="/services" className="block relative h-[400px] lg:h-[500px] rounded-[var(--radius-xl)] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80&auto=format&fit=crop"
                alt="Buying Advisory"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex justify-between items-end">
                <div className="text-white">
                  <div className="text-sm font-medium text-brass mb-3 uppercase tracking-wider">01</div>
                  <h3 className="font-display text-3xl md:text-4xl mb-3">Buying Advisory</h3>
                  <p className="text-white/80 max-w-md hidden md:block">
                    Strategic acquisition guidance, off-market sourcing, and uncompromised negotiation for your next primary residence or pied-à-terre.
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-ink transition-colors">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>

          <div className="flex flex-col gap-6 lg:col-span-1">
            <motion.div variants={fadeUp} className="flex-1 group">
              <Link href="/services" className="block relative h-full min-h-[240px] rounded-[var(--radius-xl)] bg-paper-deep p-8 flex flex-col justify-between overflow-hidden border border-stone-light/50 hover:border-forest/30 transition-colors">
                <div>
                  <div className="text-sm font-medium text-stone mb-3 uppercase tracking-wider">02</div>
                  <h3 className="font-display text-2xl text-ink mb-3 group-hover:text-forest transition-colors">Seller Representation</h3>
                  <p className="text-ink-soft text-sm">Data-driven pricing models, curated market positioning, and discreet exposure to qualified buyers.</p>
                </div>
                <div className="self-end w-10 h-10 rounded-full border border-stone-light flex items-center justify-center text-ink group-hover:bg-forest group-hover:text-white group-hover:border-forest transition-colors">
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="flex-1 group">
              <Link href="/services" className="block relative h-full min-h-[240px] rounded-[var(--radius-xl)] bg-ink-900 p-8 flex flex-col justify-between overflow-hidden border border-white/10 hover:border-brass/40 transition-colors">
                <div>
                  <div className="text-sm font-medium text-brass mb-3 uppercase tracking-wider">03</div>
                  <h3 className="font-display text-2xl text-white mb-3">Investment Advisory</h3>
                  <p className="text-stone text-sm">Portfolio analysis, cap rate benchmarking, and acquisition strategy for single-family and multi-unit investment properties.</p>
                </div>
                <div className="self-end w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-brass group-hover:border-brass transition-colors">
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
