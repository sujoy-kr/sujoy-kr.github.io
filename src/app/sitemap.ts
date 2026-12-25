import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { designs } from "@/data/designs";
import { PORTRAIT, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Only URLs and images, on purpose. Next writes <image:image> ahead of
 * <lastmod>/<changefreq>/<priority>, which the sitemap schema rejects. Google
 * ignores the last two, and a build-time lastmod would not be a real one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, image?: string) => ({
    url: `${SITE_URL}${path}`,
    ...(image ? { images: [`${SITE_URL}${image}`] } : {}),
  });
  return [
    ...["/", "/about/"].map((path) => entry(path, PORTRAIT.src)),
    ...["/cv/", "/projects/", "/design/", "/contact/"].map((path) => entry(path)),
    ...projects.map((p) => entry(`/projects/${p.slug}/`, p.thumbnail)),
    ...designs.map((d) => entry(`/design/${d.slug}/`, d.thumbnail.src)),
  ];
}
