"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const MAGNETIC = ".button, .theme-toggle, .menu-button, .lang-button";
const TILT = ".card";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** A single project or design page. */
const DETAIL = /^\/(projects|design)\/[^/]+\/$/;
/** What rises into place, piece by piece, on a project or design page. */
const RISERS = [
  ".detail-links > *",
  ".story > :first-child",
  ".story-lead",
  ".story-body",
  ".highlights > li",
  ".story .tags",
  ".readme > *",
  ".gallery-section > h2",
  ".gallery-zoom",
  ".cover",
  ".next-project",
].join(", ");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Distance from the top of the screen to where an item belongs, ignoring any animation that is moving it. */
function restingTop(item: HTMLElement) {
  let top = -window.scrollY;
  for (let node: HTMLElement | null = item; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

/**
 * Sends the parts of a detail page up from the bottom edge of the screen to their places: those on screen in reading
 * order (only when `opened` from a card; a fresh load has its own CSS entrance), those further down when they are
 * scrolled to. Returns a stop function.
 */
function raise(page: HTMLElement, opened: boolean) {
  type Item = { item: HTMLElement; top: number; left: number };
  // Items sent together share one distance, so they keep their order and never cross on the way up.
  const send = (items: Item[], state: "opening" | "now") => {
    if (!items.length) return;
    items.sort((a, b) => a.top - b.top || a.left - b.left);
    const distance = Math.round(Math.max(innerHeight - items[0].top, 0) + 40);
    items.forEach(({ item }, i) => {
      item.style.setProperty("--i", String(Math.min(i, 9)));
      item.style.setProperty("--from", `${distance}px`);
      item.setAttribute("data-rise", state);
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      const arrived = entries
        .filter((entry) => entry.isIntersecting)
        .map(({ target, boundingClientRect: box }) => ({ item: target as HTMLElement, top: box.top, left: box.left }));
      arrived.forEach(({ item }) => io.unobserve(item));
      send(arrived, "now");
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  const onScreen: Item[] = [];
  page.querySelectorAll<HTMLElement>(RISERS).forEach((item) => {
    const top = restingTop(item);
    if (item.offsetHeight > 0 && top < innerHeight * 0.94) {
      if (opened) onScreen.push({ item, top, left: item.offsetLeft });
      return;
    }
    item.setAttribute("data-rise", "wait");
    io.observe(item);
  });
  send(onScreen, "opening");
  return () => io.disconnect();
}

/**
 * Site-wide life, all progressive enhancement over the static HTML: magnetic controls, card tilt,
 * image fade-in and page transitions (a card grows into the project or design page it opens).
 */
export function Alive() {
  const router = useRouter();
  const pathname = usePathname();
  const settle = useRef<(() => void) | null>(null);

  const stopRising = useRef<(() => void) | null>(null);

  // A pending page transition ends once the new route has rendered.
  useEffect(() => {
    settle.current?.();
    const page = document.querySelector<HTMLElement>("main.detail");
    if (page && !page.hasAttribute("data-built") && !reduced()) stopRising.current = raise(page, false);
    return () => {
      stopRising.current?.();
      stopRising.current = null;
    };
  }, [pathname]);

  // Pointer effects (mouse only): magnetic controls, card tilt.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let active: HTMLElement | null = null;

    const release = (node: HTMLElement) => {
      for (const p of ["--mx", "--my", "--rx", "--ry"]) node.style.removeProperty(p);
      node.removeAttribute("data-tilt");
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (reduced()) return;
      const hit = (e.target as Element).closest<HTMLElement>(`${MAGNETIC}, ${TILT}`);
      if (hit !== active) {
        if (active) release(active);
        active = hit;
      }
      if (!active) return;
      const r = active.getBoundingClientRect();
      if (active.matches(MAGNETIC)) {
        // Measure from the resting centre so the pull doesn't feed back into itself.
        const cx = r.left + r.width / 2 - (parseFloat(active.style.getPropertyValue("--mx")) || 0);
        const cy = r.top + r.height / 2 - (parseFloat(active.style.getPropertyValue("--my")) || 0);
        active.style.setProperty("--mx", `${clamp((e.clientX - cx) * 0.3, -8, 8).toFixed(1)}px`);
        active.style.setProperty("--my", `${clamp((e.clientY - cy) * 0.3, -6, 6).toFixed(1)}px`);
      } else {
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        active.setAttribute("data-tilt", "");
        active.style.setProperty("--rx", `${(-py * 4).toFixed(2)}deg`);
        active.style.setProperty("--ry", `${(px * 4).toFixed(2)}deg`);
      }
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);

  // Page transitions (View Transitions API) while keeping client-side routing. Most links cross-fade. Opening a
  // project or design marks the clicked card and then the new page, and globals.css pairs up their cover, category,
  // title and description so that each one travels to its place while the rest of the page builds in.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!document.startViewTransition || reduced()) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.endsWith("/") || url.pathname === location.pathname) return;
      e.preventDefault();
      e.stopPropagation();
      const root = document.documentElement;
      const opening = DETAIL.test(url.pathname);
      const source = opening ? a.closest<HTMLElement>(".card, .next-project a") : null;
      let page: HTMLElement | null = null;
      const token = String(e.timeStamp);
      if (opening) {
        root.dataset.opening = token;
        source?.removeAttribute("data-tilt");
        source?.setAttribute("data-open-from", "");
      }
      const arrive = async () => {
        if (!opening || location.pathname !== url.pathname) return;
        page = document.querySelector<HTMLElement>("main.detail");
        if (!page) return;
        page.setAttribute("data-open-to", "");
        page.setAttribute("data-built", ""); // stays: removing it would restart the entrance animations
        if (!url.hash) window.scrollTo({ top: 0, behavior: "instant" });
        stopRising.current = raise(page, true);
        // The cover is already cached from the card; give it a moment to decode so it never flashes empty.
        const cover = page.querySelector<HTMLImageElement>(".detail-backdrop-img");
        if (cover) await Promise.race([cover.decode().catch(() => {}), new Promise((r) => setTimeout(r, 250))]);
      };
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const done = () => {
              clearTimeout(timer);
              settle.current = null;
              arrive().then(resolve, () => resolve());
            };
            const timer = setTimeout(done, 1200);
            settle.current = done;
            router.push(url.pathname + url.search + url.hash);
          }),
      );
      const clean = () => {
        source?.removeAttribute("data-open-from");
        page?.removeAttribute("data-open-to");
        if (root.dataset.opening === token) delete root.dataset.opening;
      };
      transition.ready.catch(() => {}); // rejected when a newer transition replaces this one
      transition.finished.then(clean, clean);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Per-page: fade lazy images in once they've loaded.
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLImageElement>("main img[loading='lazy']").forEach((img) => {
      if (img.complete || img.getBoundingClientRect().top < innerHeight) return;
      img.setAttribute("data-loading", "");
      const done = () => {
        clearTimeout(timer);
        img.removeAttribute("data-loading");
        img.setAttribute("data-loaded", "");
      };
      const timer = setTimeout(done, 6000);
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      cleanups.push(() => clearTimeout(timer));
    });
    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
