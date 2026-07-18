"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/brand-button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const onHero = !isScrolled && !isOpen && location === "/";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled || isOpen
            ? "bg-paper/90 backdrop-blur-md border-b border-stone-light/40 py-3.5 shadow-sm"
            : "bg-transparent py-6"
        )}
      >
        <div className="content-wrap flex items-center justify-between">

          {/* Wordmark */}
          <Link
            href="/"
            className={cn(
              "z-50 flex items-baseline gap-0 transition-colors duration-300 group",
              onHero ? "text-white" : "text-ink"
            )}
            aria-label="Kynehouse — Home"
          >
            <span
              className={cn(
                "font-display text-[1.55rem] leading-none tracking-[-0.025em] transition-colors duration-300",
                onHero ? "text-white" : "text-ink"
              )}
            >
              Kynehouse
            </span>
            <span
              className="font-display text-[1.55rem] leading-none text-brass transition-opacity duration-300"
              aria-hidden="true"
            >
              .
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-0.5 after:h-[1px] after:w-0 after:bg-forest after:transition-all after:duration-300 hover:after:w-full",
                  onHero
                    ? "text-white/85 hover:text-white after:bg-white"
                    : "text-ink/75 hover:text-ink",
                  location === item.href &&
                    (onHero ? "text-white after:!w-full" : "text-forest after:!w-full")
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href={SITE.phoneHref}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-brass",
                onHero ? "text-white/80 hover:text-white" : "text-ink/70"
              )}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{SITE.phone}</span>
            </a>
            <Button
              asChild
              variant={onHero ? "inverse" : "default"}
              className="text-sm"
            >
              <Link href="/contact">Book a Consultation</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn(
              "md:hidden z-50 p-2 -mr-2 transition-colors",
              !isScrolled && !isOpen && location === "/" ? "text-white" : "text-ink"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-paper flex flex-col md:hidden overflow-y-auto"
          >
            <div className="h-16 shrink-0" />

            <div className="px-6 pt-8 pb-4 border-b border-stone-light/30">
              <span className="font-display text-sm tracking-[0.2em] uppercase text-stone text-xs">
                {SITE.tagline}
              </span>
            </div>

            <nav className="flex flex-col px-6 pt-8 gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block font-display text-[2.25rem] leading-tight py-2.5 border-b border-stone-light/20 transition-colors",
                      location === item.href ? "text-forest" : "text-ink hover:text-forest"
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto px-6 pb-10 pt-10 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-medium text-stone uppercase tracking-[0.2em]">
                  Direct line
                </span>
                <a
                  href={SITE.phoneHref}
                  className="text-xl font-medium text-ink hover:text-forest transition-colors"
                >
                  {SITE.phone}
                </a>
              </div>
              <Button asChild size="lg" className="w-full">
                <Link href="/contact">Book a Consultation</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
