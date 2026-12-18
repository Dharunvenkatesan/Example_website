import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { companyInfo, companyStats, whyChooseTrinity } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Trinity",
  description: `Corporate profile, engineering governance, and leadership principles of ${companyInfo.name}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Trinity"
        title="Engineering certainty through disciplined execution."
        description="Trinity Engineering and Construction Pte Ltd is a Singapore-registered engineering and construction enterprise committed to structural precision, safety, and long-term asset value."
      />

      {/* Corporate Profile */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Corporate Profile"
              title="Structured leadership from concept to commissioning."
            />
            <div className="mt-6 space-y-5 text-base text-slate-600 leading-[1.75]">
              <p>
                Registered in Singapore (UEN: {companyInfo.registrationNumber}),{" "}
                {companyInfo.name} operates across civil engineering, commercial
                construction, industrial facilities, and technical project
                management.
              </p>
              <p>
                [Editable Company History Placeholder: Insert verified founding
                story, leadership background, and key corporate milestones here.]
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 pt-8 border-t border-slate-200">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Registration (UEN)
                </p>
                <p className="mt-1 font-heading text-lg font-semibold text-navy-950">
                  {companyInfo.registrationNumber}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Head Office
                </p>
                <p className="mt-1 font-heading text-sm font-semibold text-navy-950">
                  {companyInfo.address}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
                alt="Architectural commercial building"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values & Pillars */}
      <section className="bg-ice-50 py-20 lg:py-24 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Operating Principles"
            title="How we govern every project."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseTrinity.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 0.06}
                className="bg-white border border-slate-200 p-8"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-navy-700">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-heading text-xl font-semibold text-navy-950">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Key Metrics Placeholder */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat) => (
              <div
                key={stat.label}
                className="border border-slate-200 p-8 bg-ice-50/40"
              >
                <p className="font-heading text-3xl font-semibold text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-navy-950">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-8 py-4 transition-colors"
            >
              Connect With Our Leadership
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
