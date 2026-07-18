"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/brand-button";
import { fadeUp } from "@/lib/motion";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper pt-24">
      <motion.div
        className="text-center max-w-md px-6"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-8 h-8 text-forest" />
        </div>
        <h1 className="font-display text-4xl text-ink mb-4">Message received.</h1>
        <p className="text-ink-soft mb-10 leading-relaxed">
          We typically respond within a few hours during business hours. If your inquiry is
          time-sensitive, you&apos;re welcome to call us directly at{" "}
          <a href="tel:+18435550142" className="text-forest hover:underline">
            +1 (843) 555-0142
          </a>
          .
        </p>
        <Button asChild size="lg">
          <Link href="/">Return to Home</Link>
        </Button>
      </motion.div>
    </div>
  );
}
