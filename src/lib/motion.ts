/** Whether the visitor asked for less movement. */
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Resolves once an image is ready to paint, or after `limit` ms, so an animation never starts on a blank picture. */
export const painted = (image: HTMLImageElement, limit: number) =>
  Promise.race([image.decode().catch(() => {}), new Promise<void>((resolve) => setTimeout(resolve, limit))]);

export const EASE = "cubic-bezier(0.3, 0.1, 0.2, 1)";

let latest: ViewTransition | null = null;

/**
 * Starts a view transition with its kind in `data-vt` on <html> until it ends, unless a newer one has taken over.
 * globals.css styles each kind, and pictures the header on its own meanwhile: as part of a scrolled page's picture
 * it slips out of view on phones.
 */
export function startTransition(kind: "page" | "lang" | "theme", update: () => void | Promise<void>) {
  const root = document.documentElement;
  root.dataset.vt = kind;
  const current = document.startViewTransition(update);
  latest = current;
  const end = () => {
    if (latest === current) delete root.dataset.vt;
  };
  current.finished.then(end, end);
  return current;
}
