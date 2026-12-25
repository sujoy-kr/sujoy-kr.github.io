/** Whether the visitor asked for less movement. */
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Resolves once an image is ready to paint, or after `limit` ms, so an animation never starts on a blank picture. */
export const painted = (image: HTMLImageElement, limit: number) =>
  Promise.race([image.decode().catch(() => {}), new Promise<void>((resolve) => setTimeout(resolve, limit))]);

export const EASE = "cubic-bezier(0.3, 0.1, 0.2, 1)";
