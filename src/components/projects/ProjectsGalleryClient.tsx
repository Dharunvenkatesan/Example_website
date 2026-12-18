"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { ProjectItem } from "@/data/siteData";

const CATEGORIES = [
  "All",
  "Commercial",
  "Industrial",
  "Infrastructure",
  "Civil Engineering",
] as const;

export function ProjectsGalleryClient({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-12 border-b border-slate-200 pb-6"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "bg-navy-800 text-white"
                  : "bg-ice-50 text-slate-600 hover:bg-ice-100 hover:text-navy-900"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-slate-200 bg-ice-50/40">
          <p className="text-base text-slate-600">
            No projects listed in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block bg-white border border-slate-200 hover:border-navy-700/60 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-navy-700 font-semibold mb-3">
                  <span>{project.category}</span>
                  <span className="text-slate-400 font-normal">
                    {project.year}
                  </span>
                </div>
                <h2 className="font-heading text-xl font-semibold text-navy-950 group-hover:text-navy-700 transition-colors">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {project.summary}
                </p>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-navy-700" />
                    {project.location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-navy-800 group-hover:translate-x-1 transition-transform">
                    View Project <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
