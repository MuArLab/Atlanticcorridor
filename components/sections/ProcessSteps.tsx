import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";

type ProcessStepsProps = {
  title?: string;
  intro?: string;
  steps?: ReadonlyArray<{ step: number; title: string }>;
};

export function ProcessSteps({
  title = site.processShared.title,
  intro,
  steps = site.processShared.steps,
}: ProcessStepsProps) {
  return (
    <section className="bg-white/60 py-16 sm:py-20">
      <Container>
        <SectionTitle
          title={title}
          description={intro ? <p>{intro}</p> : undefined}
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-sand-200 bg-sand-50 p-6"
            >
              <span className="font-serif text-4xl text-dune-500">
                {String(item.step).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-2xl text-ocean-900">
                {item.title}
              </h3>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
