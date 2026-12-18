"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { projectsData } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="bg-ice-50 py-24 lg:py-32 border-y border-slate-200/70 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <SectionHeader
            eyebrow="Featured Portfolio"
            title="Representative project capabilities."
            description="hi. portfolio slots ready to showcase verified Trinity Engineering and Construction Pte Ltd developments."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0 transition-all duration-300 hover:gap-3"
          >
            Explore All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} yOffset={22}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block bg-white border border-slate-200 hover:border-navy-700/60 hover:shadow-[0_16px_38px_rgba(6,59,86,0.08)] transition-all duration-300"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.7 }
                  }
                  whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200"
                >
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>
                <div className="p-8">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-navy-700 font-semibold mb-3">
                    <span>{project.category}</span>
                    <span className="text-slate-400 font-normal">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-navy-950 group-hover:text-navy-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-navy-700" />
                      {project.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-navy-800 group-hover:translate-x-1.5 transition-transform duration-300">
                      Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
