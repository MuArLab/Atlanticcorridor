import { ExpertiseGrid } from "@/components/sections/ExpertiseGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: { absolute: site.seo.defaultTitle },
  description: site.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const whatsappHref = buildWhatsAppUrl(buildQuoteWhatsAppMessage());
  const domainTags = site.home.tagline.split(" · ");

  return (
    <>
      <Hero
        eyebrow={site.location.label}
        title={site.home.h1}
        description={
          <>
            {site.home.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </>
        }
        actions={
          <>
            <Button href={site.home.primaryCta.href} variant="secondary">
              {site.home.primaryCta.label}
            </Button>
            <Button href={whatsappHref} variant="whatsapp" external>
              {site.home.secondaryCta.label}
            </Button>
          </>
        }
        tags={domainTags}
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <ExpertiseGrid />
      <ProcessSteps
        title={site.home.processTitle}
        intro={site.home.processIntro}
        steps={site.home.processSteps}
      />
      <section className="py-8">
        <Container>
          <SiteImage
            src="/Atlanticcorridor.jpeg"
            alt="ATLANTIC CORRIDOR — Dakhla"
            width={1942}
            height={809}
            priority
          />
        </Container>
      </section>
      <CtaBand
        title={site.home.closingCta.title}
        primaryHref={site.home.closingCta.href}
        primaryLabel={site.home.closingCta.label}
        secondaryHref={whatsappHref}
        secondaryLabel={site.home.secondaryCta.label}
      />
    </>
  );
}
