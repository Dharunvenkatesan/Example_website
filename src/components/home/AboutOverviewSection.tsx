"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { companyInfo } from "@/data/siteData";

export function AboutOverviewSection() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div id="about" className="scroll-mt-24">
      {/* Company Introduction */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-4" yOffset={16}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-navy-700">
                Corporate Overview
              </p>
              <p className="mt-3 text-xs text-slate-500 tracking-wide">
                UEN {companyInfo.registrationNumber}
              </p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.12} yOffset={16}>
              <p className="font-heading text-2xl sm:text-3xl lg:text-[32px] font-medium text-navy-950 leading-[1.35] tracking-[-0.015em]">
                Trinity Engineering and Construction Pte Ltd combines structural
                rigour, disciplined project governance, and hands-on site
                leadership to deliver enduring built assets.
              </p>
              <p className="mt-6 text-base text-slate-600 leading-[1.75] max-w-2xl">
                Headquartered in Singapore, our multidisciplinary teams partner
                with developers, industrial operators, and institutional clients
                from early constructability planning through precision handover.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About Trinity Section */}
      <section className="bg-ice-50 py-24 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              ref={imageWrapRef}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <motion.div
                  style={{ y: shouldReduceMotion ? 0 : parallaxY }}
                  className="absolute inset-[-20px]"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80"
                    alt="Trinity engineering leadership and structural planning"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>

            <Reveal delay={0.16} yOffset={18} className="lg:col-span-6">
              <SectionHeader
                eyebrow="About Trinity"
                title="Built on technical integrity and accountable delivery."
                description="We approach every commission with engineering clarity—aligning design intent, regulatory compliance, programme certainty, and workplace safety."
              />
              <div className="mt-8 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  From complex foundations and civil infrastructure to commercial
                  and industrial developments, our project teams operate with
                  transparent communication and single-point accountability.
                </p>
              </div>
              <div className="mt-9">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-950 tracking-[0.02em] border-b border-navy-800 pb-1 transition-all duration-300 hover:gap-3"
                >
                  Discover Our Company
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
