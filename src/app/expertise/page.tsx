import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { servicesData, engineeringCapabilities } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Expertise",
  description:
    "Civil infrastructure, commercial construction, industrial facilities, and project management services by Trinity Engineering and Construction Pte Ltd.",
};

export default function ExpertisePage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Expertise"
        title="Multidisciplinary engineering & construction delivery."
        description="From deep foundations and structural works to turnkey commercial and industrial facilities, our teams deliver technical precision at every stage."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {servicesData.map((service, index) => (
            <Reveal
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center scroll-mt-28"
            >
              <div
                id={service.id}
                className={`lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-navy-700">
                  DISCIPLINE {service.number}
                </span>
                <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-semibold text-navy-950 tracking-[-0.015em]">
                  {service.title}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {service.fullDescription}
                </p>
                <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-navy-800 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ice-50 py-20 lg:py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-navy-950 mb-10">
            Technical Specifications &amp; Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {engineeringCapabilities.map((cap) => (
              <div
                key={cap.category}
                className="bg-white border border-slate-200 p-8"
              >
                <h3 className="font-heading text-lg font-semibold text-navy-900 pb-4 border-b border-slate-100">
                  {cap.category}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-8 py-4 transition-colors"
            >
              Discuss Technical Requirements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
