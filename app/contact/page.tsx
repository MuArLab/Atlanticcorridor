import { ContactForm } from "@/components/forms/ContactForm";
import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Contact",
  description: site.contactPage.intro,
  path: "/contact",
});

type ContactPageProps = {
  searchParams: Promise<{ service?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const whatsappHref = buildWhatsAppUrl(buildQuoteWhatsAppMessage());

  return (
    <>
      <Hero
        compact
        eyebrow="Contact"
        title={site.contactPage.h1}
        description={<p>{site.contactPage.intro}</p>}
        actions={
          <>
            <Button href="#formulaire" variant="secondary">
              {site.contactPage.primaryCta.label}
            </Button>
            <Button href={whatsappHref} variant="whatsapp" external>
              {site.contactPage.whatsappCta.label}
            </Button>
          </>
        }
      />
      <WaveDivider className="bg-ocean-700 text-sand-50 -mt-px" />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="h-fit space-y-4">
            <h2 className="font-serif text-2xl text-ocean-900">
              {site.contactPage.detailsLabel}
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-muted">
              <li>{site.location.label}</li>
              <li>
                {site.contactPage.phoneLabel}
                {"\u00A0: "}
                <a
                  href={`tel:${site.contact.phoneTel}`}
                  className="font-medium text-ocean-900 hover:underline"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                Email
                {"\u00A0: "}
                <a
                  href={`mailto:${site.contact.email}`}
                  className="font-medium text-ocean-900 hover:underline"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>
            <Button href={whatsappHref} variant="whatsapp" external>
              {site.contactPage.whatsappCta.label}
            </Button>
          </Card>

          <div id="formulaire" className="scroll-mt-28">
            <h2 className="font-serif text-2xl text-ocean-900">
              {site.contactPage.primaryCta.label}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {site.contactPage.form.requiredNote}
            </p>
            <div className="mt-6">
              <ContactForm defaultService={params.service} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
