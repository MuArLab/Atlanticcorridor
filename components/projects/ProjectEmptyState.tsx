import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { site } from "@/content/site";

export function ProjectEmptyState() {
  return (
    <div className="space-y-8">
      <Card className="text-center">
        <p className="font-serif text-2xl text-ocean-900">
          {site.projectsPage.emptyMessage}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
          {site.projectsPage.emptyHint}
        </p>
        <div className="mt-6">
          <Button href={site.projectsPage.emptyCta.href}>
            {site.projectsPage.emptyCta.label}
          </Button>
        </div>
      </Card>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {site.projectsPage.blocksPreview.map((block) => (
          <li
            key={block}
            className="rounded-2xl border border-dashed border-sand-200 bg-white/50 px-4 py-5 text-sm text-muted"
          >
            {block}
          </li>
        ))}
      </ul>
    </div>
  );
}
