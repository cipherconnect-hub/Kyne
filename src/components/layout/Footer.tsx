"use client";
import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { Newsletter } from "@/components/sections/Newsletter";

export function Footer() {
  return (
    <footer data-theme="dark" className="bg-paper text-ink pt-20 pb-10 border-t border-stone-light">
      <div className="content-wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="font-display text-3xl mb-6 inline-block">
              Kynehouse.
            </Link>
            <p className="text-ink-soft max-w-sm mb-8 leading-relaxed">
              {SITE.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="text-stone hover:text-brass transition-colors text-sm font-medium">Instagram</a>
              <a href={SITE.social.linkedin} target="_blank" rel="noreferrer" className="text-stone hover:text-brass transition-colors text-sm font-medium">LinkedIn</a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6 flex flex-col gap-4">
            <h3 className="font-display text-lg mb-2">Explore</h3>
            {FOOTER_LINKS.explore.map((link) => (
              <Link key={link.href} href={link.href} className="text-ink-soft hover:text-brass transition-colors w-fit">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="font-display text-lg mb-2">Company</h3>
            {FOOTER_LINKS.company.map((link) => (
              <Link key={link.href} href={link.href} className="text-ink-soft hover:text-brass transition-colors w-fit">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-display text-lg mb-2">Private List</h3>
            <p className="text-sm text-ink-soft mb-2">Join for discreet market updates and off-market opportunities.</p>
            <Newsletter />
          </div>

        </div>

        <div className="pt-8 border-t border-stone-light flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone">
          <p>© {new Date().getFullYear()} {SITE.name} Real Estate Advisory. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>{SITE.address}</span>
            <a href={`mailto:${SITE.email}`} className="hover:text-brass transition-colors">{SITE.email}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
