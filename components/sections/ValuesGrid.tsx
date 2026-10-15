import { CheckCircle2, Handshake, ListChecks, Wallet } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";

const icons = [CheckCircle2, Wallet, Handshake, ListChecks];

export function ValuesGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionTitle title={site.about.engagementsTitle} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {site.about.engagements.map((engagement, index) => {
            const Icon = icons[index] ?? CheckCircle2;
            return (
              <Card key={engagement} className="flex gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lagoon-500/10 text-lagoon-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-base leading-relaxed text-ink">{engagement}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
