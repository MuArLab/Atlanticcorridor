export type ProjectCategory =
  | "communication"
  | "tourisme"
  | "evenementiel"
  | "voyage"
  | "conseil";

export type ProjectMedia =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
      title: string;
    };

export type ProjectTestimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type Project = {
  slug: string;
  title: string;
  client?: string;
  category: ProjectCategory;
  year?: number;
  location?: string;
  summary: string;
  context: string;
  objectives: string[];
  services: string[];
  media: ProjectMedia[];
  /** Only documented facts — never invent results. */
  results: string[];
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
