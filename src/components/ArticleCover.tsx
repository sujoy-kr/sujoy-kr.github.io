import type { Article } from "@/data/articles";

/** An article's picture, on its card and behind its title: near the top of both pages, so loaded early. */
export function ArticleCover({ article: { image }, sizes, className }: { article: Article; sizes: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={image.src}
      srcSet={`${image.src.replace(/\.webp$/, "-800.webp")} 800w, ${image.src} ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      fetchPriority="high"
      decoding="async"
    />
  );
}
