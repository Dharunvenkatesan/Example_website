import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { safetyPillars } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Health & Safety",
  description:
    "Workplace Safety and Health (WSH) governance, risk assessment protocols, and environmental stewardship at Trinity Engineering and Construction Pte Ltd.",
};

export default function SafetyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Health, Safety & Environment"
        title="Safety is the foundation of every engineering decision."
        description="We maintain uncompromising Workplace Safety and Health (WSH) standards across all active construction sites, protecting our people, partners, and the public."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {safetyPillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 0.06}
                className="border border-slate-200 p-8 lg:p-10 bg-ice-50/40"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 bg-navy-800 text-white mb-6">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl font-semibold text-navy-950">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 bg-navy-950 text-white p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-ice-100/80 mb-3">
                Accreditation &amp; Compliance
              </p>
              <h3 className="font-heading text-2xl font-semibold">
                [WSH / bizSAFE / ISO Certification Placeholder]
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Replace this section with verified regulatory certifications,
                safety awards, and audit milestones held by Trinity Engineering
                and Construction Pte Ltd.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-navy-950 hover:bg-ice-100 text-sm font-semibold px-7 py-4 shrink-0 transition-colors"
            >
              Request HSE Documentation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
