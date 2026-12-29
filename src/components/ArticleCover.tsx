import type { Article } from "@/data/articles";
import type { Lang } from "@/lib/locale";

/** An article's picture, on its card and behind its title. `priority` where it is near the top of the page, to load it early. */
export function ArticleCover({
  article: { image },
  lang,
  sizes,
  className,
  priority = false,
}: {
  article: Article;
  lang: Lang;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={image.src}
      srcSet={`${image.src.replace(/\.webp$/, "-800.webp")} 800w, ${image.src} ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt[lang]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
