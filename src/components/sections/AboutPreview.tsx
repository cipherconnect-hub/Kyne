"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeader } from "./SectionHeader";
import { fadeUp, staggerContainer, revealViewport } from "@/lib/motion";
import { Button } from "@/components/ui/brand-button";

export function AboutPreview() {
  return (
    <section className="py-24 bg-paper-dim">
      <div className="content-wrap">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center"
          variants={staggerContainer(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          <motion.div className="lg:col-span-5 order-2 lg:order-1" variants={fadeUp}>
            <div className="relative aspect-[3/4] rounded-[var(--radius-xl)] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80&auto=format&fit=crop"
                alt="Alexis Kyne"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-ink/10 mix-blend-multiply" />
            </div>
          </motion.div>

          <motion.div className="lg:col-span-7 order-1 lg:order-2" variants={fadeUp}>
            <SectionHeader
              eyebrow="The Principal"
              heading="A different kind of real estate advisory."
              className="mb-8"
            />
            <div className="space-y-6 text-lg text-ink-soft mb-10 leading-relaxed font-body">
              <p>
                We believe that true luxury isn&apos;t a price point—it&apos;s an experience defined by expertise, discretion, and an unrelenting commitment to your best interests.
              </p>
              <p>
                For over a decade, we&apos;ve helped families, founders, and investors navigate Charleston&apos;s complex real estate market. We don&apos;t just sell houses; we provide considered strategy backed by deep local knowledge and data-driven insight.
              </p>
              <p>
                Whether you&apos;re acquiring a historic generational estate South of Broad or quietly repositioning an investment property, you deserve representation that acts as a true fiduciary.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg">
              <Link href="/about">Read our full story</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
