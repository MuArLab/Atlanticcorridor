import {
  CalendarDays,
  Compass,
  Lightbulb,
  Megaphone,
  Plane,
} from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";

const icons = {
  communication: Megaphone,
  tourisme: Compass,
  evenementiel: CalendarDays,
  voyage: Plane,
  conseil: Lightbulb,
} as const;

export function ExpertiseGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionTitle title={site.home.expertisesTitle} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.home.expertises.map((expertise) => {
            const Icon = icons[expertise.slug];
            return (
              <Card key={expertise.slug} className="flex flex-col">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ocean-900/5 text-lagoon-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl text-ocean-900">
                  {expertise.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {expertise.description}
                </p>
                <Link
                  href={`/${expertise.slug}`}
                  className="mt-5 text-sm font-medium text-ocean-900 underline-offset-4 hover:underline"
                >
                  {site.ui.learnMore}
                </Link>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
