import type { Text } from "@/content/translations";

/** Les textes de type Text ont leurs traductions dans content/translations.ts. */
export type ProjectCategory =
  "communication" | "tourisme" | "evenementiel" | "voyage" | "conseil";

export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt: Text;
    }
  | {
      type: "video";
      src: string;
      title: Text;
    };

export type ProjectTestimonial = {
  quote: Text;
  author: string;
  role?: Text;
};

export type Project = {
  slug: string;
  title: Text;
  client?: string;
  category: ProjectCategory;
  year?: number;
  location?: string;
  summary: Text;
  context: Text;
  objectives: Text[];
  services: Text[];
  media: ProjectMedia[];
  /** Only documented facts — never invent results. */
  results: Text[];
  testimonial?: ProjectTestimonial;
};

/**
 * Realisations will be added here when available.
 * Keep empty until verified project data exists.
 */
export const projects: Project[] = [];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category?: ProjectCategory) {
  if (!category) return projects;
  return projects.filter((project) => project.category === category);
}
