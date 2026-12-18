import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heroContent } from "@/data/siteData";
import { Reveal } from "@/components/ui/Reveal";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex items-end bg-navy-950 overflow-hidden scroll-mt-24"
    >
      <HeroSlideshow
        slides={heroContent.backgroundImages}
        intervalMs={heroContent.slideshowIntervalMs}
        transitionSec={heroContent.slideshowTransitionSec}
      />
      {/* Refined architectural gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/30" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ice-100/85 mb-5">
            {heroContent.eyebrow}
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[58px] font-semibold text-white tracking-[-0.025em] leading-[1.08]">
            {heroContent.headline}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-200/90 leading-[1.7] max-w-2xl">
            {heroContent.subheadline}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex items-center gap-2.5 bg-white text-navy-950 hover:bg-ice-100 text-sm font-semibold tracking-[0.02em] px-7 py-4 transition-all duration-300 hover:translate-y-[-1px]"
            >
              {heroContent.primaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex items-center gap-2.5 border border-white/40 hover:border-white hover:bg-white/5 text-white text-sm font-medium tracking-[0.02em] px-7 py-4 transition-all duration-300"
            >
              {heroContent.secondaryCta.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
