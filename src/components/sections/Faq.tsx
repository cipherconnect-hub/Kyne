"use client";
import { HOME_FAQS, FaqItem } from "@/data/content";
import { SectionHeader } from "./SectionHeader";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/brand-accordion";
import { motion } from "framer-motion";
import { fadeUp, revealViewport } from "@/lib/motion";

export function Faq({ items = HOME_FAQS }: { items?: FaqItem[] }) {
  return (
    <section className="py-24 bg-paper">
      <div className="content-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <SectionHeader
                eyebrow="Common Questions"
                heading="Clarity up front."
                description="We believe in absolute transparency. Here's what new clients typically ask before we start working together."
              />
            </div>
          </div>

          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={fadeUp}
          >
            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
              {items.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-stone-light py-2">
                  <AccordionTrigger className="text-left font-display text-xl text-ink hover:text-forest hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-ink-soft text-base leading-relaxed pt-2 pb-6">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
