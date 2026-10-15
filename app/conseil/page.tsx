import { ServicePage } from "@/components/sections/ServicePage";
import { getServiceBySlug } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";

const service = getServiceBySlug("conseil")!;

export const metadata = createPageMetadata({
  title: service.title,
  description: service.seoDescription,
  path: service.href,
});

export default function ConseilPage() {
  return <ServicePage service={service} />;
}
