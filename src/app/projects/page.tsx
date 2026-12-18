import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProjectsGalleryClient } from "@/components/projects/ProjectsGalleryClient";
import { projectsData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Explore commercial, industrial, infrastructure, and civil engineering portfolio capabilities of Trinity Engineering and Construction Pte Ltd.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Projects & Portfolio"
        title="Engineered spaces built for permanence."
        description="Filter representative project slots by sector below. Verified project records and photography can be updated directly in the central data configuration."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ProjectsGalleryClient projects={projectsData} />
        </div>
      </section>
    </>
  );
}
