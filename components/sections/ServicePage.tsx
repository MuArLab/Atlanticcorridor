import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceList } from "@/components/sections/ServiceList";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WaveDivider } from "@/components/ui/WaveDivider";
import type { Service } from "@/content/services";
import { services } from "@/content/services";
import { site } from "@/content/site";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

type ServicePageProps = {
  service: Service;
};

export function ServicePage({ service }: ServicePageProps) {
  const contactHref = `/contact?service=${service.slug}`;
  const otherServices = services.filter((item) => item.slug !== service.slug);
  const whatsappHref = buildWhatsAppUrl(
    buildQuoteWhatsAppMessage(service.title),
  );

  return (
    <>
      <Hero
        compact
        eyebrow={service.title}
        title={service.h1}
        description={service.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        actions={
          <>
            <Button href={contactHref} variant="secondary">
              {service.ctaLabel}
            </Button>
            <Button href={whatsappHref} variant="whatsapp" external>
              {site.contactPage.whatsappCta.label}
            </Button>
          </>
        }
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <ServiceList items={service.prestations} />
      <ProcessSteps />
      <CtaBand
        title={service.ctaLabel}
        description={site.contactPage.intro}
        primaryHref={contactHref}
        primaryLabel={service.ctaLabel}
        secondaryHref={whatsappHref}
        secondaryLabel={site.contactPage.whatsappCta.label}
      />
      <section className="pb-16 sm:pb-20">
        <Container>
          <SectionTitle title={site.nav.expertisesLabel} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  className="block rounded-2xl border border-sand-200 bg-white/80 px-4 py-5 text-sm font-medium text-ocean-900 shadow-sm transition hover:border-lagoon-500/40 hover:shadow-md"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
