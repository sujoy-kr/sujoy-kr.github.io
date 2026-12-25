import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { designs } from "@/data/designs";
import { services } from "@/data/services";
import { localPath } from "@/lib/locale";
import { PORTRAIT, abs } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Every page in both languages. Only URLs, language alternates and images, on purpose. Next writes <image:image> ahead of
 * <lastmod>/<changefreq>/<priority>, which the sitemap schema rejects. Google
 * ignores the last two, and a build-time lastmod would not be a real one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, image?: string) => {
    const bn = abs(localPath(path, "bn"));
    return [abs(path), bn].map((url) => ({
      url,
      alternates: { languages: { en: abs(path), bn, "x-default": abs(path) } },
      ...(image ? { images: [abs(image)] } : {}),
    }));
  };
  return [
    ...["/", "/about/"].flatMap((path) => entry(path, PORTRAIT.src)),
    ...["/cv/", "/projects/", "/design/", "/services/", "/contact/"].flatMap((path) => entry(path)),
    ...services.flatMap((s) => entry(`/services/${s.slug}/`)),
    ...projects.flatMap((p) => entry(`/projects/${p.slug}/`, p.thumbnail)),
    ...designs.flatMap((d) => entry(`/design/${d.slug}/`, d.thumbnail.src)),
  ];
}
