import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/ui/Container";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Mentions légales",
  description: site.legal.intro,
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Informations légales"
        title={site.legal.h1}
        description={<p>{site.legal.intro}</p>}
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <Container className="space-y-10 py-16 sm:py-20">
        {site.legal.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="font-serif text-2xl text-ocean-900">
              {section.title}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-muted">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
