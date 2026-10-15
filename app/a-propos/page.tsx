import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "À propos",
  description:
    "ATLANTIC CORRIDOR, entreprise basée à Dakhla, accompagne les organisations en communication, tourisme, événementiel, voyage et conseil.",
  path: "/a-propos",
});

export default function AboutPage() {
  const whatsappHref = buildWhatsAppUrl(buildQuoteWhatsAppMessage());

  return (
    <>
      <Hero
        compact
        eyebrow="À propos"
        title={site.about.h1}
        description={site.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <section className="py-16 sm:py-20">
        <Container>
          <SectionTitle
            title={site.about.visionTitle}
            description={<p>{site.about.vision}</p>}
          />
        </Container>
      </section>
      <ValuesGrid />
      <CtaBand
        title={site.home.closingCta.title}
        primaryHref={site.home.closingCta.href}
        primaryLabel={site.home.closingCta.label}
        secondaryHref={whatsappHref}
        secondaryLabel={site.contactPage.whatsappCta.label}
      />
    </>
  );
}
