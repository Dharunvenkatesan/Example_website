import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  whyChooseTrinity,
  engineeringCapabilities,
  companyStats,
} from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseSection() {
  return (
    <div id="why-trinity" className="scroll-mt-24">
      {/* Why Choose Trinity */}
      <section className="bg-ice-50/70 py-24 lg:py-28 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Why Choose Trinity"
              title="Engineering leadership defined by accountability."
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseTrinity.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.09}
                yOffset={20}
                className="bg-white border border-slate-200/80 border-t-2 border-t-navy-800 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(6,59,86,0.06)]"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-navy-700">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Capabilities */}
      <section className="bg-navy-950 text-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Engineering Capabilities"
              title="Technical depth across every phase of construction."
              light
            />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {engineeringCapabilities.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={idx * 0.1}
                className="bg-navy-900/60 border border-navy-800 p-8"
              >
                <h3 className="font-heading text-lg font-semibold text-white mb-6 pb-4 border-b border-navy-800">
                  {group.category}
                </h3>
                <ul className="space-y-3.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company Statistics & Safety Commitment */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.06}
                className="bg-ice-50/50 border border-slate-200 p-8"
              >
                <p className="font-heading text-3xl lg:text-4xl font-semibold text-navy-900 tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold text-navy-950">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs text-slate-500">{stat.note}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="bg-ice-50 border border-slate-200 p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-800 mb-4">
                <ShieldCheck className="w-4 h-4" />
                Health &amp; Safety Commitment
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-navy-950 tracking-[-0.02em]">
                Zero compromise on workplace safety and environmental care.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                Every Trinity site operates under formal Risk Assessments,
                Permit-to-Work controls, and daily safety briefings to protect
                our workforce, partners, and surrounding communities.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2.5 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-7 py-4 transition-all duration-300 hover:translate-y-[-1px]"
              >
                Safety Governance
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
