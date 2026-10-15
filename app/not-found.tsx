import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lagoon-500">
        Erreur 404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-ocean-900 sm:text-5xl">
        {site.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-muted">{site.notFound.description}</p>
      <div className="mt-8">
        <Button href={site.notFound.cta.href}>
          {site.notFound.cta.label}
        </Button>
      </div>
    </Container>
  );
}
