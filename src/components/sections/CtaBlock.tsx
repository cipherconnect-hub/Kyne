"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/brand-button";
import { fadeUp, revealViewport } from "@/lib/motion";

interface CtaBlockProps {
  heading?: string;
  description?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  showProof?: boolean;
}

export function CtaBlock({
  heading = "Ready for a different kind of advisory?",
  description = "Whether you're buying, selling, or simply want a candid read on the market — we'd love to talk.",
  primaryCta = "Book a Consultation",
  primaryHref = "/contact",
  secondaryCta = "View Properties",
  secondaryHref = "/properties",
  showProof = false,
}: CtaBlockProps) {
  return (
    <section className="py-24 bg-ink-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brass via-transparent to-transparent" />
      <div className="content-wrap relative z-10">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={fadeUp}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px] bg-brass/60" />
            <span className="text-brass font-medium tracking-[0.18em] uppercase text-xs">
              Kynehouse Advisory
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight tracking-[-0.02em]">
            {heading}
          </h2>
          <p className="text-stone-light/70 text-lg mb-10 max-w-xl leading-relaxed">{description}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-ink-900 hover:bg-stone-light font-medium"
            >
              <Link href={primaryHref}>{primaryCta}</Link>
            </Button>
            {secondaryCta && (
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white border border-white/25 hover:bg-white/10 font-medium"
              >
                <Link href={secondaryHref ?? "/properties"}>{secondaryCta}</Link>
              </Button>
            )}
          </div>

          {showProof && (
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center gap-8">
              <div>
                <div className="font-display text-3xl text-white">$412M+</div>
                <div className="text-stone/60 text-xs uppercase tracking-widest mt-1">Transaction Volume</div>
              </div>
              <div>
                <div className="font-display text-3xl text-white">11</div>
                <div className="text-stone/60 text-xs uppercase tracking-widest mt-1">Years in Market</div>
              </div>
              <div>
                <div className="font-display text-3xl text-white">98%</div>
                <div className="text-stone/60 text-xs uppercase tracking-widest mt-1">Client Retention</div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
