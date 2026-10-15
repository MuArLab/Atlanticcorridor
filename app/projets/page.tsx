import { Suspense } from "react";
import { ProjectEmptyState } from "@/components/projects/ProjectEmptyState";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { WaveDivider } from "@/components/ui/WaveDivider";
import {
  getProjectsByCategory,
  type ProjectCategory,
} from "@/content/projects";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projets & Réalisations",
  description: site.projectsPage.intro,
  path: "/projets",
});

type ProjetsPageProps = {
  searchParams: Promise<{ categorie?: string }>;
};

const categories: ProjectCategory[] = [
  "communication",
  "tourisme",
  "evenementiel",
  "voyage",
  "conseil",
];

function isProjectCategory(value?: string): value is ProjectCategory {
  return !!value && categories.includes(value as ProjectCategory);
}

export default async function ProjetsPage({ searchParams }: ProjetsPageProps) {
  const params = await searchParams;
  const category = isProjectCategory(params.categorie)
    ? params.categorie
    : undefined;
  const projects = getProjectsByCategory(category);

  return (
    <>
      <Hero
        compact
        eyebrow="Projets"
        title={site.projectsPage.h1}
        description={<p>{site.projectsPage.intro}</p>}
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <section className="py-16 sm:py-20">
        <Container className="space-y-8">
          <Suspense fallback={null}>
            <ProjectFilters />
          </Suspense>
          {projects.length === 0 ? (
            <ProjectEmptyState />
          ) : (
            <ProjectGrid projects={projects} />
          )}
        </Container>
      </section>
    </>
  );
}
