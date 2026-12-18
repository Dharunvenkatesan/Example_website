import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { careerOpenings } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function CareersHomeSection() {
  return (
    <section id="careers" className="bg-white py-24 lg:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <SectionHeader
            eyebrow="Careers at Trinity"
            title="Build enduring infrastructure with an accountable team."
            description="We welcome disciplined engineers, project managers, quantity surveyors, and WSH professionals committed to technical excellence."
          />
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0 transition-all duration-300 hover:gap-3"
          >
            View All Openings
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {careerOpenings.map((role, idx) => (
            <Reveal
              key={role.title}
              delay={idx * 0.08}
              yOffset={20}
              className="border border-slate-200 hover:border-navy-700/50 bg-ice-50/30 p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(6,59,86,0.06)]"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-700">
                  {role.department}
                </span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-navy-950">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {role.summary}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-navy-700" />
                    {role.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-navy-700" />
                    {role.type}
                  </span>
                </div>
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-800 hover:text-navy-950 transition-colors"
                >
                  Apply <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
