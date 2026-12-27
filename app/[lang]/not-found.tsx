import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import { getT } from "@/lib/i18n-server";

export default async function NotFound() {
  const t = await getT();
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lagoon-500">
        {t("Erreur 404")}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-ocean-900 sm:text-5xl">
        {t(site.notFound.title)}
      </h1>
      <p className="mt-4 max-w-md text-muted">{t(site.notFound.description)}</p>
      <div className="mt-8">
        <Button href={site.notFound.cta.href}>
          {t(site.notFound.cta.label)}
        </Button>
      </div>
    </Container>
  );
}
