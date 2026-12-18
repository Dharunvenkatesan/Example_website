import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin, Calendar, Building2 } from "lucide-react";
import { projectsData } from "@/data/siteData";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ice-100/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600 mb-3">
            {project.category} &nbsp;|&nbsp; {project.status}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.12] max-w-4xl">
            {project.title}
          </h1>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-navy-800 max-w-3xl text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="mt-0.5 text-white">{project.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Client
                </p>
                <p className="mt-0.5 text-white">{project.client}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Year
                </p>
                <p className="mt-0.5 text-white">{project.year}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content & Gallery */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-semibold text-navy-950">
                Project Overview
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-[1.8]">
                {project.summary}
              </p>

              <h3 className="mt-10 font-heading text-lg font-semibold text-navy-950">
                Key Deliverables &amp; Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <Check className="w-4 h-4 text-navy-800 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-ice-50 border border-slate-200 p-8">
                <h3 className="font-heading text-lg font-semibold text-navy-950 pb-4 border-b border-slate-200">
                  Scope of Works
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-navy-800 rounded-full mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <Link
                    href="/contact"
                    className="block w-full text-center bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium py-3.5 transition-colors"
                  >
                    Enquire About Similar Works
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div>
            <h2 className="font-heading text-2xl font-semibold text-navy-950 mb-8">
              Project Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map((img, i) => (
                <figure key={i} className="border border-slate-200 bg-white">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-xs text-slate-500">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
