"use client";
import { useEffect, useState } from "react";
import { reduced } from "@/lib/motion";
import { Tx } from "./Tx";

/** How far down (px) counts as having scrolled. */
const SCROLLED = 24;
/** Laptops and desktops: a mouse or trackpad, and a wide window. Phones and tablets are touch-first in any orientation. */
const COMPUTER = "(hover: hover) and (pointer: fine) and (min-width: 821px)";

/** "Scroll down" at the bottom of the screen on a page that has just opened, on laptops and desktops only. The first scroll takes it away for good. */
export function ScrollHint() {
  const [state, setState] = useState<"waiting" | "shown" | "leaving" | "gone">("waiting");
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY <= SCROLLED) return;
      window.removeEventListener("scroll", onScroll);
      setState("leaving");
    };
    // Wait for the opening animation, and for the browser to restore the position on a page returned to.
    const id = setTimeout(() => {
      const below = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY > SCROLLED || below < 200 || !window.matchMedia(COMPUTER).matches) return setState("gone");
      setState("shown");
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 1200);
    return () => {
      clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    if (state !== "leaving") return;
    const id = setTimeout(() => setState("gone"), 400);
    return () => clearTimeout(id);
  }, [state]);
  if (state === "waiting" || state === "gone") return null;
  return (
    <button
      type="button"
      className="scroll-hint"
      data-leaving={state === "leaving" || undefined}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.75, behavior: reduced() ? "auto" : "smooth" })}
    >
      <Tx en="Scroll down" bn="নিচে দেখুন" />
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14m-6-6 6 6 6-6" />
      </svg>
    </button>
  );
}
