import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { getProjectBySlug, projects, type Project } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { getT } from "@/lib/i18n-server";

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

async function ProjectDetail({ project }: { project: Project }) {
  const t = await getT();
  const service = services.find((item) => item.slug === project.category);
  const categoryLabel = service ? t(service.title) : project.category;
  const whatsappHref = buildWhatsAppUrl(
    buildQuoteWhatsAppMessage(t, categoryLabel),
  );

  return (
    <>
      <Hero
        compact
        eyebrow={[categoryLabel, project.year, project.location]
          .filter(Boolean)
          .join(" · ")}
        title={t(project.title)}
        description={
          <>
            {project.client ? (
              <p>{`${t("Client")}\u00A0: ${project.client}`}</p>
            ) : null}
            <p>{t(project.summary)}</p>
          </>
        }
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <Container className="space-y-12 py-16 sm:py-20">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-ocean-900">
            {t("Le contexte et les objectifs")}
          </h2>
          <p className="leading-relaxed text-muted">{t(project.context)}</p>
          {project.objectives.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
              {project.objectives.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-ocean-900">
            {t("Les prestations réalisées")}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-ink">
            {project.services.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-ocean-900">
            {t("Une sélection de photos ou de vidéos")}
          </h2>
          {project.media.length === 0 ? (
            <SiteImage alt={`${t("Visuel")} — ${t(project.title)}`} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {project.media.map((item) =>
                item.type === "image" ? (
                  <SiteImage key={item.src} src={item.src} alt={t(item.alt)} />
                ) : (
                  <div
                    key={item.src}
                    className="aspect-video overflow-hidden rounded-2xl bg-ocean-900/5"
                  >
                    <iframe
                      src={item.src}
                      title={t(item.title)}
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
            {t("Les résultats documentés")}
          </h2>
          {project.results.length === 0 ? (
            <p className="text-muted">
              {t("Aucun résultat documenté pour le moment.")}
            </p>
          ) : (
            <ul className="list-disc space-y-2 pl-5 text-ink">
              {project.results.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          )}
        </section>

        {project.testimonial ? (
          <section className="rounded-2xl border border-sand-200 bg-white/80 p-6">
            <h2 className="font-serif text-2xl text-ocean-900">
              {t("Témoignage du client")}
            </h2>
            <blockquote className="mt-4 text-lg leading-relaxed text-ink">
              {`«\u00A0${t(project.testimonial.quote)}\u00A0»`}
            </blockquote>
            <p className="mt-3 text-sm text-muted">
              {project.testimonial.author}
              {project.testimonial.role
                ? ` — ${t(project.testimonial.role)}`
                : ""}
            </p>
          </section>
        ) : null}
      </Container>
      <CtaBand
        title={t(site.home.closingCta.title)}
        primaryHref={`/contact?service=${project.category}`}
        primaryLabel={t(site.home.closingCta.label)}
        secondaryHref={whatsappHref}
        secondaryLabel={t(site.contactPage.whatsappCta.label)}
      />
    </>
  );
}
