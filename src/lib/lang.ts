"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { langOf, type Lang } from "./locale";

const never = () => () => {};

/** The language of the current page, which its address decides. */
export function useLang(): Lang {
  const lang = langOf(usePathname());
  return useSyncExternalStore(
    never,
    () => lang,
    // 404.html is one English file served at every unknown address, so it must also hydrate as English.
    () => (typeof document !== "undefined" && document.querySelector("[data-not-found]") ? "en" : lang),
  );
}
