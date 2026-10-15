import { ServicePage } from "@/components/sections/ServicePage";
import { getServiceBySlug } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("evenementiel")!;

export const metadata = createPageMetadata({
  title: service.title,
  description: service.seoDescription,
  path: service.href,
});

export default function EvenementielPage() {
  return <ServicePage service={service} />;
}
