import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { careerOpenings, companyInfo } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore engineering, project management, and workplace safety career opportunities at Trinity Engineering and Construction Pte Ltd.",
};

export default function CareersPage() {
  return (
    <>
      <PageBanner
        eyebrow="Careers"
        title="Build your engineering career with Trinity."
        description="We welcome disciplined engineers, project managers, quantity surveyors, and safety professionals who take pride in technical excellence."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-navy-950">
              Current Opportunities
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Representative roles below can be updated in{" "}
              <code className="text-xs bg-ice-50 px-1.5 py-0.5 border border-slate-200">
                src/data/siteData.ts
              </code>{" "}
              or enquiries sent directly to{" "}
              <a
                href={`mailto:${companyInfo.email}?subject=Career%20Application`}
                className="text-navy-800 underline underline-offset-4"
              >
                {companyInfo.email}
              </a>
              .
            </p>
          </div>

          <div className="space-y-6">
            {careerOpenings.map((role, idx) => (
              <Reveal
                key={role.title}
                delay={idx * 0.05}
                className="border border-slate-200 hover:border-navy-700/50 p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors"
              >
                <div className="max-w-2xl">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-700">
                    {role.department}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-navy-950">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {role.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-navy-700" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-navy-700" />
                      {role.type}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-6 py-3.5 shrink-0 transition-colors"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
