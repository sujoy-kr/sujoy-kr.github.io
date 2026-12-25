"use client"; // from a server component, prefetching a link would also download the large cover of the page behind it

import { sizedSrc, sizedWidths } from "@/lib/image-sizes.mjs";

/** A project or design cover: the browser downloads the smallest size that is sharp where it is shown. */
export function Thumb({
  src,
  width,
  height,
  alt,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const widths = sizedWidths(width);
  return (
    <img
      className={className}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      srcSet={[...widths.map((w) => `${sizedSrc(src, w)} ${w}w`), `${src} ${width}w`].join(", ")}
      src={widths.length ? sizedSrc(src, widths[Math.min(1, widths.length - 1)]) : src}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
