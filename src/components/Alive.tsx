"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { basePath } from "@/lib/locale";
import { painted, reduced, startTransition } from "@/lib/motion";
import { originOf, setOrigin } from "@/lib/origin";
import { smoothWheel } from "@/lib/wheel";

const MAGNETIC = ".button, .theme-toggle, .menu-button, .lang-button";
const TILT = ".card";
/** What holds an endless animation. */
const LOOPS = ".hero, .portrait-backdrop-img, .marquee, .detail-backdrop-gradient";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** A single project, design or article page. */
const DETAIL = /^(?:\/bn)?\/(projects|design|articles)\/[^/]+\/$/;
/** What rises into place, piece by piece, on a project, design or article page. */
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
  ".article > section > *",
  ".next-project",
].join(", ");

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
      // The image viewer may have revealed some already.
      send(arrived.filter(({ item }) => item.dataset.rise === "wait"), "now");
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
 * Site-wide life, all progressive enhancement over the static HTML: gliding mouse wheel, magnetic controls, card tilt,
 * image fade-in and page transitions (a card grows into the project, design or article page it opens).
 */
export function Alive() {
  const router = useRouter();
  const pathname = usePathname();
  const settle = useRef<(() => void) | null>(null);

  const shown = useRef(pathname);
  const stopRising = useRef<(() => void) | null>(null);

  // A pending page transition ends once the new route has rendered.
  useEffect(() => {
    shown.current = pathname;
    settle.current?.();
    const page = document.querySelector<HTMLElement>("main.detail");
    if (page && !page.hasAttribute("data-built") && !reduced()) stopRising.current = raise(page, false);
    return () => {
      stopRising.current?.();
      stopRising.current = null;
    };
  }, [pathname]);

  useEffect(smoothWheel, []);

  // Endless animations rest while they are off screen, which leaves more of every frame for scrolling.
  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-resting", !isIntersecting)),
    );
    document.querySelectorAll(LOOPS).forEach((item) => io.observe(item));
    return () => io.disconnect();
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
  // project, design or article marks the clicked card and then the new page, and globals.css pairs up their cover, category,
  // title and description so that each one travels to its place while the rest of the page builds in. Going back
  // cross-fades to the list, scrolled to where it was left.
  useEffect(() => {
    const root = document.documentElement;
    originOf(location.pathname); // notes now whether this visit began with a shared link
    /** Notes the page being left, and the card's place on it, for the back link of the page `to`. */
    const leave = (link: HTMLAnchorElement, to: string) => {
      if (DETAIL.test(location.pathname)) {
        // From one project to the next: back still leads to where the first was opened.
        const origin = originOf(location.pathname);
        setOrigin(to, origin && { ...origin, spot: undefined });
        return;
      }
      const card = link.closest<HTMLElement>(".card");
      setOrigin(to, {
        href: basePath(location.pathname) + location.search,
        place: window.scrollY,
        spot: card ? restingTop(card) : undefined,
      });
    };
    const instantly = (top: number) => window.scrollTo({ top, behavior: "instant" });
    // Covers are usually cached already; give them a moment to decode so they never flash empty.
    const decoded = (image: HTMLImageElement | null | undefined) =>
      image && painted(image, 150);

    const still = () => !document.startViewTransition || reduced(); // no transitions here: unsupported or unwanted

    /** Runs `navigate` inside a view transition: `arrive` prepares the new page; `clean`, given when opening a detail page, runs when all is still. */
    const travel = (navigate: () => void, arrive?: () => Promise<unknown>, clean?: () => void) => {
      if (still()) {
        settle.current = () => {
          settle.current = null;
          void arrive?.();
        };
        navigate();
        return;
      }
      const token = String(performance.now());
      if (clean) root.dataset.opening = token;
      const transition = startTransition(
        "page",
        () =>
          new Promise<void>((resolve) => {
            const done = () => {
              clearTimeout(timer);
              settle.current = null;
              if (arrive) arrive().then(() => resolve(), () => resolve());
              else resolve();
            };
            // A slow page must not freeze the screen: let go, and prepare it without the movement once it renders.
            const timer = setTimeout(() => {
              if (settle.current !== done) return resolve(); // a newer navigation is waiting now
              settle.current = () => {
                settle.current = null;
                arrive?.().finally(() => clean?.());
              };
              resolve();
            }, 1200);
            settle.current = done;
            navigate();
          }),
      );
      const end = () => {
        clean?.();
        if (root.dataset.opening === token) delete root.dataset.opening;
      };
      transition.ready.catch(() => {}); // rejected when a newer transition replaces this one
      transition.finished.then(end, end);
    };

    const open = (link: HTMLAnchorElement, url: URL, navigate: () => void) => {
      const source = link.closest<HTMLElement>(".card, .next-project a");
      let page: HTMLElement | null = null;
      leave(link, url.pathname);
      const cover = source?.querySelector<HTMLImageElement>(".card-image img")?.currentSrc;
      source?.removeAttribute("data-tilt");
      source?.setAttribute("data-open-from", "");
      travel(
        navigate,
        async () => {
          if (location.pathname !== url.pathname) return;
          page = document.querySelector<HTMLElement>("main.detail");
          if (!page) return;
          page.setAttribute("data-open-to", "");
          page.setAttribute("data-built", ""); // stays: removing it would restart the entrance animations
          if (!url.hash) instantly(0);
          stopRising.current = raise(page, true);
          const backdrop = page.querySelector<HTMLImageElement>(".detail-backdrop-img");
          // The page needs a larger copy of the cover; show the card's, already loaded, until that one arrives.
          if (backdrop && cover) backdrop.style.background = `url("${cover}") center top / cover`;
          await decoded(backdrop);
        },
        () => {
          source?.removeAttribute("data-open-from");
          page?.removeAttribute("data-open-to");
        },
      );
    };

    /** The project list applies the filters in its address just after it renders, which moves the cards. Timers, because frames stop during a transition. */
    const listed = async () => {
      const waiting = () => {
        const list = document.querySelector<HTMLElement>("[data-address]");
        return list && list.dataset.address !== new URLSearchParams(location.search).toString();
      };
      for (let i = 0; i < 40 && waiting(); i++) await new Promise((resolve) => setTimeout(resolve, 15));
    };

    /** Back from the detail page `from` to the page `to`, with its card at the height on screen where it was opened. */
    const goBack = (from: string, to: string, navigate: () => void) =>
      travel(navigate, async () => {
        if (location.pathname !== to) return;
        document.querySelector("main")?.setAttribute("data-returned", "");
        await listed();
        if (location.pathname !== to) return;
        const known = originOf(from);
        const origin = known && basePath(to) === known.href.split("?")[0] ? known : undefined;
        if (origin) instantly(origin.place);
        const card = document.querySelector(`main .card a[href="${from}"]`)?.closest<HTMLElement>(".card");
        if (!card) return;
        // Go by the card, not the scroll position, in case the page is laid out differently now.
        const spot = origin?.spot;
        if (spot !== undefined) instantly(window.scrollY + restingTop(card) - spot);
        const top = restingTop(card);
        if (spot === undefined || top > innerHeight - 80 || top + card.offsetHeight < 150) {
          instantly(window.scrollY + top - Math.max((innerHeight - card.offsetHeight) / 2, 84)); // below the header
        }
      });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      if (a.hasAttribute("hreflang")) return; // LanguageSwitch has its own transition
      const url = new URL(a.href, location.href);
      // The footer’s call to action, on the contact page it leads to: back up to the top.
      if (a.matches(".footer-title") && url.pathname === location.pathname) {
        e.preventDefault();
        window.scrollTo({ top: 0 }); // smooth, or instant with reduced motion: see globals.css
        return;
      }
      if (url.origin !== location.origin || !url.pathname.endsWith("/") || url.pathname === location.pathname) return;
      if (still() && !a.matches(".back-link")) {
        if (DETAIL.test(url.pathname)) leave(a, url.pathname);
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const navigate = () => router.push(url.pathname + url.search + url.hash);
      if (DETAIL.test(url.pathname)) open(a, url, navigate);
      else if (a.matches(".back-link")) goBack(location.pathname, url.pathname, navigate);
      else travel(navigate);
    };

    // The browser's Back button: hold the event until the page has been pictured, then pass it on to the router.
    let passing = false;
    const onPopState = (e: PopStateEvent) => {
      const from = shown.current;
      const to = location.pathname;
      if (passing || still()) return;
      if (e.hasUAVisualTransition || !e.state?.__NA || !DETAIL.test(from) || DETAIL.test(to)) return;
      e.stopImmediatePropagation();
      const state = e.state;
      const top = window.scrollY;
      // The browser applies the list's scroll position to the page still on screen; undo that before the picture.
      requestAnimationFrame(() => instantly(top));
      goBack(from, to, () => {
        passing = true;
        window.dispatchEvent(new PopStateEvent("popstate", { state }));
        passing = false;
      });
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState, true);
    };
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
