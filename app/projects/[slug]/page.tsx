import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { ProjectDetailView } from "@/components/projects/project-detail-view";
import { getProjectBySlug, projects } from "@/lib/data";
import { COMPANY } from "@/lib/company";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${COMPANY.brandName}`,
    };
  }

  return {
    title: `${project.name} | ${COMPANY.brandName}`,
    description: `${project.name} by ${COMPANY.brandName} (${COMPANY.legalName}). View official photographs, project details, and book a site visit.`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative w-full bg-ivory text-ink overflow-x-hidden font-sans">
      <Navbar />
      <ProjectDetailView project={project} />
      <Footer />
      <FloatingActions />
    </main>
  );
}
