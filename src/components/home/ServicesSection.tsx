"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { servicesData } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(servicesData[0].id);

  return (
    <section id="expertise" className="bg-white py-24 lg:py-32 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <SectionHeader
            eyebrow="Our Expertise"
            title="Integrated engineering and construction capabilities."
            description="Select a discipline below to inspect our core scope and technical delivery standards."
          />
          <Link
            href="/expertise"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0 transition-all duration-300 hover:gap-3"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const isActive = activeId === service.id;

            return (
              <Reveal key={service.id} delay={index * 0.1} yOffset={24}>
                <button
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-expanded={isActive}
                  className={`w-full h-full text-left p-8 lg:p-10 border transition-all duration-300 ${
                    isActive
                      ? "bg-navy-900 text-white border-navy-900 shadow-[0_18px_44px_rgba(6,59,86,0.14)]"
                      : "bg-white text-slate-800 border-slate-200 hover:border-navy-700/60 hover:bg-ice-50/60 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(6,59,86,0.06)]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-heading text-xs font-semibold tracking-[0.2em] ${
                        isActive ? "text-ice-100/80" : "text-navy-700"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`text-[11px] uppercase tracking-[0.14em] font-medium ${
                        isActive ? "text-ice-100" : "text-slate-400"
                      }`}
                    >
                      {isActive ? "Active Scope" : "Inspect Scope"}
                    </span>
                  </div>

                  <h3
                    className={`font-heading text-xl sm:text-2xl font-semibold tracking-[-0.015em] ${
                      isActive ? "text-white" : "text-navy-950"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${
                      isActive ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {service.shortDescription}
                  </p>

                  {isActive && (
                    <ul className="mt-6 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-ice-100"
                        >
                          <Check className="w-4 h-4 text-ice-100 shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
