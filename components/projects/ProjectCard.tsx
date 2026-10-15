import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { SiteImage } from "@/components/ui/SiteImage";
import type { Project } from "@/content/projects";
import { services } from "@/content/services";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const categoryLabel =
    services.find((service) => service.slug === project.category)?.title ??
    project.category;
  const cover = project.media.find((item) => item.type === "image");

  return (
    <Card className="overflow-hidden p-0">
      <SiteImage
        src={cover?.type === "image" ? cover.src : null}
        alt={cover?.type === "image" ? cover.alt : project.title}
        className="rounded-none"
      />
      <div className="space-y-3 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lagoon-500">
          {categoryLabel}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h2 className="font-serif text-2xl text-ocean-900">
          <Link
            href={`/projets/${project.slug}`}
            className="hover:underline underline-offset-4"
          >
            {project.title}
          </Link>
        </h2>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
      </div>
    </Card>
  );
}
