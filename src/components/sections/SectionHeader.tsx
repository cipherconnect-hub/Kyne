"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ eyebrow, heading, description, align = "left", className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
      {eyebrow && (
        <motion.div
          variants={fadeUp}
          className={cn("flex items-center gap-3 text-brass font-medium tracking-[0.18em] uppercase text-[11px] sm:text-xs", align === "center" && "justify-center")}
        >
          <div className="w-7 h-[1px] bg-brass/60 shrink-0" />
          <span>{eyebrow}</span>
          {align === "center" && <div className="w-7 h-[1px] bg-brass/60 shrink-0" />}
        </motion.div>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-tight tracking-[-0.015em]"
      >
        {heading}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className="text-base sm:text-lg text-ink-soft max-w-xl leading-relaxed mt-1">
          {description}
        </motion.p>
      )}
    </div>
  );
}
