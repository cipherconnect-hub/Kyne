"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { Button } from "@/components/ui/brand-button";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set(".hero-reveal", { y: 60, opacity: 0 });
      gsap.set(bgRef.current, { scale: 1.08 });
      tl.to(bgRef.current, { scale: 1, duration: 2.8, ease: "power2.out" })
        .to(".hero-reveal", { y: 0, opacity: 1, duration: 1.1, stagger: 0.13 }, "-=2.4");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-ink-900 text-paper"
    >
      <img
        ref={bgRef}
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80&auto=format&fit=crop"
        alt="Charleston luxury property"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-ink-900/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/55 via-ink-900/10 to-transparent" />

      <div className="relative h-full content-wrap flex flex-col justify-end pb-24 sm:pb-28 md:pb-32 pt-24">
        <div className="max-w-3xl xl:max-w-4xl">
          <h1 className="font-display text-[2.75rem] leading-[1.04] sm:text-6xl md:text-[4.5rem] lg:text-[5rem] text-white mb-5 sm:mb-7 tracking-[-0.025em]">
            <div className="overflow-hidden pb-1">
              <div className="hero-reveal">The advice we&apos;d</div>
            </div>
            <div className="overflow-hidden pb-1">
              <div className="hero-reveal" style={{ color: "rgba(216,211,199,0.75)" }}>
                want, if it were
              </div>
            </div>
            <div className="overflow-hidden pb-1">
              <div className="hero-reveal">our money.</div>
            </div>
          </h1>

          <p className="text-base sm:text-lg text-stone-light/85 max-w-sm sm:max-w-lg mb-8 sm:mb-10 leading-[1.7] hero-reveal">
            For buyers, sellers, and investors who expect more than a listing search — considered
            strategy, discreet representation, and results that speak for themselves.
          </p>

          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 hero-reveal">
            <Button
              asChild
              size="lg"
              className="bg-white text-ink-900 hover:bg-stone-light font-medium text-sm sm:text-base"
            >
              <Link href="/contact">Book a Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-white border border-white/25 hover:bg-white/10 font-medium text-sm sm:text-base"
            >
              <Link href="/properties">View Properties</Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 right-4 md:right-8 flex items-end gap-5 sm:gap-10 md:gap-12 hero-reveal">
          <div className="text-right">
            <div className="font-display text-2xl sm:text-3xl text-white tracking-tight leading-none">$412M+</div>
            <div className="text-[10px] sm:text-xs text-stone uppercase tracking-[0.15em] mt-1">Transaction Volume</div>
          </div>
          <div className="text-right">
            <div className="font-display text-2xl sm:text-3xl text-white tracking-tight leading-none">11</div>
            <div className="text-[10px] sm:text-xs text-stone uppercase tracking-[0.15em] mt-1">Years Experience</div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="font-display text-2xl sm:text-3xl text-white tracking-tight leading-none">98%</div>
            <div className="text-[10px] sm:text-xs text-stone uppercase tracking-[0.15em] mt-1">Client Retention</div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2.5 hero-reveal">
          <div className="w-[1px] h-14 bg-white/20 relative overflow-hidden rounded-full">
            <div
              className="absolute left-0 w-full rounded-full"
              style={{
                height: "40%",
                background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.75), transparent)",
                animation: "hero-scroll-line 2s cubic-bezier(0.4,0,0.6,1) infinite",
              }}
            />
          </div>
          <span className="text-[10px] text-stone/60 uppercase tracking-[0.22em]">Scroll</span>
        </div>
      </div>

      <style>{`
        @keyframes hero-scroll-line {
          0%   { top: -40%; opacity: 0; }
          20%  { opacity: 1; }
          80%  { opacity: 1; }
          100% { top: 140%; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
