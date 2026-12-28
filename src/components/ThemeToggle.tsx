"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useLang } from "@/lib/lang";
import { reduced, startTransition } from "@/lib/motion";

const key = "portfolio-theme";
function subscribe(notify: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const syncPreference = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
      /* Storage may be disabled. */
    }
    document.documentElement.dataset.theme =
      saved === "light" || saved === "dark"
        ? saved
        : media.matches
          ? "dark"
          : "light";
    notify();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) syncPreference();
  };
  window.addEventListener("portfolio-theme-change", notify);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", syncPreference);
  return () => {
    window.removeEventListener("portfolio-theme-change", notify);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", syncPreference);
  };
}
const getSnapshot = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerSnapshot = () => "light";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = theme === "dark" ? "light" : "dark";

  const label =
    useLang() === "bn" ? (next === "dark" ? "ডার্ক মোড চালু করুন" : "লাইট মোড চালু করুন") : `Switch to ${next} mode`;
  // The browser's own bars take the colour of the theme in use, not the system's.
  useEffect(() => {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => (meta.content = color));
  }, [theme]);
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => {
        const root = document.documentElement;
        const apply = () => {
          root.dataset.theme = next;
          try {
            localStorage.setItem(key, next);
          } catch {
            /* The switch still works without persistence. */
          }
          window.dispatchEvent(new Event("portfolio-theme-change"));
        };
        if (!document.startViewTransition || reduced()) {
          apply();
          return;
        }
        // Circular reveal growing from the toggle.
        const box = event.currentTarget.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const transition = startTransition("theme", apply);
        transition.ready.then(
          () => {
            // Grows for 650 ms, then stays full until the transition is closed below. Left to run out, Chrome now and then
            // shows the old theme for a frame between the end of the animation and the end of the transition.
            const animate = (pseudo: string, [from, to]: string[]) =>
              root.animate(
                {
                  clipPath: [from, to, to],
                  opacity: [1, 1, 1],
                  offset: [0, 0.5, 1],
                  easing: ["cubic-bezier(0.4, 0, 0.2, 1)", "linear"],
                },
                { duration: 1300, pseudoElement: `::view-transition-${pseudo}` },
              );
            const circle = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
            // Everything but the circle. The header is see-through, so its old picture must leave where the new one shows.
            const outside = (r: number) =>
              `path(evenodd, "M0 0H${innerWidth}V${innerHeight}H0Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z")`;
            // The header is pictured on its own, at the top left of the screen, so the same circle fits both.
            const reveal = animate("new(root)", circle);
            animate("new(site-header)", circle);
            animate("old(site-header)", [outside(0), outside(radius)]); // hidden in globals.css but for this
            const close = () => {
              if (Number(reveal.currentTime ?? Infinity) < 680) requestAnimationFrame(close);
              else transition.skipTransition();
            };
            close();
          },
          () => {}, // skipped, e.g. by a newer transition: the theme has changed all the same
        );
      }}
    >
      {/* Both icons are in the HTML and CSS shows the right one, so it is correct before the script runs. */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path className="icon-moon" d="M20.4 14A8.5 8.5 0 0 1 10 3.6 8.5 8.5 0 1 0 20.4 14Z" />
        <g className="icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
      </svg>
    </button>
  );
}
