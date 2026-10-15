import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-sand-200 bg-ocean-900 text-sand-50">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo className="text-sand-50 [&_span]:text-sand-50 [&_svg]:text-lagoon-500" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-200">
            {site.footer.tagline}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-sand-200">
            {site.footer.columns.expertises.title}
          </h2>
          <ul className="mt-4 space-y-2">
            {site.footer.columns.expertises.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-sand-50/90 hover:text-dune-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-sand-200">
            {site.footer.columns.entreprise.title}
          </h2>
          <ul className="mt-4 space-y-2">
            {site.footer.columns.entreprise.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-sand-50/90 hover:text-dune-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-sand-200">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-sand-50/90">
            <li>{site.location.label}</li>
            <li>
              <a
                href={`tel:${site.contact.phoneTel}`}
                className="hover:text-dune-500"
              >
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-dune-500"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="hover:text-dune-500"
              >
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-sand-200 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.footer.copyrightSuffix}
        </p>
        <Link href={site.footer.legalLink.href} className="hover:text-dune-500">
          {site.footer.legalLink.label}
        </Link>
      </Container>
    </footer>
  );
}
