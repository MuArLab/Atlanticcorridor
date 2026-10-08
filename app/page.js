import Image from "next/image";
import { createPageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata = createPageMetadata({
  title: {
    absolute: SITE_NAME,
  },
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Image
        src="/Atlanticcorridor.jpeg"
        alt="Atlantic Corridor"
        width={1942}
        height={809}
        priority
      />
    </main>
  );
}
