import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { WaveDivider } from "@/components/ui/WaveDivider";
import {
  getProjectBySlug,
  projects,
  type Project,
} from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: "Projet introuvable",
      path: `/projets/${slug}`,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projets/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}

function ProjectDetail({ project }: { project: Project }) {
  const categoryLabel =
    services.find((service) => service.slug === project.category)?.title ??
    project.category;
  const whatsappHref = buildWhatsAppUrl(
    buildQuoteWhatsAppMessage(categoryLabel),
  );

  return (
    <>
      <Hero
        compact
        eyebrow={[categoryLabel, project.year, project.location]
          .filter(Boolean)
          .join(" · ")}
        title={project.title}
        description={
          <>
            {project.client ? (
              <p>{`Client\u00A0: ${project.client}`}</p>
            ) : null}
            <p>{project.summary}</p>
          </>
        }
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <Container className="space-y-12 py-16 sm:py-20">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-ocean-900">
            Le contexte et les objectifs
          </h2>
          <p className="leading-relaxed text-muted">{project.context}</p>
          {project.objectives.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
              {project.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-ocean-900">
            Les prestations réalisées
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-ink">
            {project.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-ocean-900">
            Une sélection de photos ou de vidéos
          </h2>
          {project.media.length === 0 ? (
            <SiteImage alt={`Visuel — ${project.title}`} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {project.media.map((item) =>
                item.type === "image" ? (
                  <SiteImage
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                  />
                ) : (
                  <div
                    key={item.src}
                    className="aspect-video overflow-hidden rounded-2xl bg-ocean-900/5"
                  >
                    <iframe
                      src={item.src}
                      title={item.title}
                      className="h-full w-full"
                      allowFullScreen
                    />
                  </div>
                ),
              )}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-ocean-900">
            Les résultats documentés
          </h2>
          {project.results.length === 0 ? (
            <p className="text-muted">
              Aucun résultat documenté pour le moment.
            </p>
          ) : (
            <ul className="list-disc space-y-2 pl-5 text-ink">
              {project.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>

        {project.testimonial ? (
          <section className="rounded-2xl border border-sand-200 bg-white/80 p-6">
            <h2 className="font-serif text-2xl text-ocean-900">
              Témoignage du client
            </h2>
            <blockquote className="mt-4 text-lg leading-relaxed text-ink">
              {`«\u00A0${project.testimonial.quote}\u00A0»`}
            </blockquote>
            <p className="mt-3 text-sm text-muted">
              {project.testimonial.author}
              {project.testimonial.role
                ? ` — ${project.testimonial.role}`
                : ""}
            </p>
          </section>
        ) : null}
      </Container>
      <CtaBand
        title={site.home.closingCta.title}
        primaryHref={`/contact?service=${project.category}`}
        primaryLabel={site.home.closingCta.label}
        secondaryHref={whatsappHref}
        secondaryLabel={site.contactPage.whatsappCta.label}
      />
    </>
  );
}
