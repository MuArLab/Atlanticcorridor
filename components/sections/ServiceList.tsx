import {
  CalendarDays,
  Camera,
  Compass,
  FileText,
  Flag,
  Globe2,
  Handshake,
  Hotel,
  Map,
  Megaphone,
  Mic2,
  Mountain,
  Network,
  Presentation,
  Route,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";

const fallbackIcons: LucideIcon[] = [
  Megaphone,
  FileText,
  Camera,
  Globe2,
  Presentation,
  Users,
  Map,
  Compass,
  Mountain,
  Route,
  CalendarDays,
  Mic2,
  Sparkles,
  Hotel,
  Handshake,
  Network,
  Flag,
];

type ServiceListProps = {
  title?: string;
  items: readonly string[];
};

export function ServiceList({
  title = site.ui.prestationsTitle,
  items,
}: ServiceListProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionTitle title={title} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => {
            const Icon = fallbackIcons[index % fallbackIcons.length];
            return (
              <li key={item}>
                <Card className="flex h-full items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-900/5 text-lagoon-500">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink sm:text-base">
                    {item}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
