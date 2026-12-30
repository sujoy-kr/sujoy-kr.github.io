/** Shared by the site (Thumb.tsx) and the generator (scripts/size-images.mjs), so the two always agree. */
const WIDTHS = [480, 800, 1200, 1600];

/** @param {number} original width of the original file */
export const sizedWidths = (original) => WIDTHS.filter((w) => w < original);

/** /images/gsg/thumbnail.webp at 480 → /images/sized/gsg/thumbnail-480.webp
 * @param {string} src
 * @param {number} width */
export const sizedSrc = (src, width) =>
  src.replace(/^\/images\//, "/images/sized/").replace(/\.[^.]+$/, `-${width}.webp`);

/** Size of an article's picture in link previews. */
export const SHARE = { width: 1200, height: 630 };

/** The JPEG for link previews, since not every app shows a WebP: /articles/x.webp → /images/sized/articles/x.jpg
 * @param {string} src */
export const shareSrc = (src) => src.replace(/^\/articles\//, "/images/sized/articles/").replace(/\.webp$/, ".jpg");
