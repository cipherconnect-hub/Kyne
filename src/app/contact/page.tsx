"use client";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Faq } from "@/components/sections/Faq";
import { SITE } from "@/lib/constants";
import { MapPin, Phone, Mail } from "lucide-react";
import { HOME_FAQS } from "@/data/content";

export default function ContactPage() {
  return (
    <div className="pt-32 lg:pt-40 bg-paper min-h-screen">
      <div className="content-wrap mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Contact"
              heading="Let's start a conversation."
              description="Whether you're ready to buy, sell, or simply want a candid read on the market — we're happy to talk."
              className="mb-12"
            />

            <div className="space-y-6 mb-16">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-forest" />
                </div>
                <div>
                  <div className="text-xs text-stone uppercase tracking-widest mb-1">Office</div>
                  <div className="text-ink font-medium">{SITE.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-forest" />
                </div>
                <div>
                  <div className="text-xs text-stone uppercase tracking-widest mb-1">Phone</div>
                  <a
                    href={SITE.phoneHref}
                    className="text-ink font-medium hover:text-forest transition-colors"
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-forest" />
                </div>
                <div>
                  <div className="text-xs text-stone uppercase tracking-widest mb-1">Email</div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-ink font-medium hover:text-forest transition-colors"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-paper-dim rounded-[var(--radius-xl)] p-8 lg:p-12 border border-stone-light">
              <h3 className="font-display text-2xl text-ink mb-8">Send us a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-paper-dim py-24 border-t border-stone-light/30">
        <div className="content-wrap">
          <SectionHeader
            eyebrow="FAQ"
            heading="Common questions."
            className="max-w-2xl mb-12"
          />
          <Faq items={HOME_FAQS} />
        </div>
      </div>
    </div>
  );
}
