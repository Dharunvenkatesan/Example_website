import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  whyChooseTrinity,
  engineeringCapabilities,
  companyStats,
  testimonialsData,
  companyInfo,
} from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function EnterpriseCredentialsSection() {
  return (
    <>
      {/* Why Choose Trinity */}
      <section className="bg-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Choose Trinity"
            title="Engineering leadership defined by accountability."
          />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseTrinity.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="border-t-2 border-navy-800 pt-6"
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
          <SectionHeader
            eyebrow="Engineering Capabilities"
            title="Technical depth across every phase of construction."
            light
          />
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {engineeringCapabilities.map((group, idx) => (
              <Reveal
                key={group.category}
                delay={idx * 0.08}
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

      {/* Company Statistics */}
      <section className="bg-ice-50 py-20 lg:py-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.05}
                className="bg-white border border-slate-200 p-8"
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
        </div>
      </section>

      {/* Health & Safety Commitment */}
      <section className="bg-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal className="bg-ice-50 border border-slate-200 p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-800 mb-4">
                <ShieldCheck className="w-4 h-4" />
                Health &amp; Safety Commitment
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-navy-950 tracking-[-0.02em]">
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
                className="inline-flex items-center gap-2.5 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-7 py-4 transition-colors"
              >
                Safety Governance
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Client Testimonials (renders only when verified testimonials are added) */}
      {testimonialsData.length > 0 && (
        <section className="bg-ice-50 py-24 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeader
              eyebrow="Client Perspectives"
              title="Trusted by institutional and commercial partners."
            />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonialsData.map((t, i) => (
                <blockquote
                  key={i}
                  className="bg-white border border-slate-200 p-8"
                >
                  <p className="text-base text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6 text-sm font-semibold text-navy-950">
                    {t.author} —{" "}
                    <span className="font-normal text-slate-500">
                      {t.role}, {t.organization}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Strong Contact Call-to-Action */}
      <section className="bg-navy-900 text-white py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Reveal className="max-w-3xl mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ice-100/80 mb-4">
              Start a Conversation
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.02em] leading-[1.15]">
              Discuss your upcoming engineering or construction programme.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Connect directly with our project engineering team at{" "}
              <a
                href={`mailto:${companyInfo.email}`}
                className="underline underline-offset-4 hover:text-white"
              >
                {companyInfo.email}
              </a>{" "}
              or{" "}
              <a
                href={companyInfo.phoneHref}
                className="underline underline-offset-4 hover:text-white"
              >
                {companyInfo.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-navy-950 hover:bg-ice-100 text-sm font-semibold px-8 py-4 transition-colors"
              >
                Request a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${companyInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white text-sm font-medium px-8 py-4 transition-colors"
              >
                WhatsApp Our Team
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
