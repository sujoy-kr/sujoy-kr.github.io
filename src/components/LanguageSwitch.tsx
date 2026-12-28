"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { FlagBD, FlagUK } from "./Flags";
import { useLang } from "@/lib/lang";
import { basePath, localPath, type Lang } from "@/lib/locale";
import { reduced, startTransition } from "@/lib/motion";

const options: { code: Lang; label: string; Flag: typeof FlagUK }[] = [
  { code: "en", label: "English", Flag: FlagUK },
  { code: "bn", label: "বাংলা", Flag: FlagBD },
];

/** Fetches the Bangla font, which English pages do without, so that its text does not change shape after it shows. */
const banglaFont = () => {
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-bangla");
  return document.fonts.load(`1em ${family}`, "কa").catch(() => {}); // a letter from each of its two files
};

export function LanguageSwitch() {
  const lang = useLang();
  const router = useRouter();
  const path = basePath(usePathname());
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const settle = useRef<(() => void) | null>(null);
  const current = options.find((o) => o.code === lang) ?? options[0];

  useEffect(() => {
    if (!open) return;
    void banglaFont(); // early, while the visitor chooses
    const close = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  // The page in the other language has rendered.
  useLayoutEffect(() => {
    if (!settle.current) return;
    const main = document.querySelector("main");
    main?.setAttribute("data-still", "");
    main?.setAttribute("data-built", ""); // tells Alive to leave a detail page as it is
    settle.current();
    settle.current = null;
  }, [lang]);

  /** Opens the same page in the other language, at the same place, in one soft cross-fade. */
  const change = (href: string, to: Lang) => {
    const go = () => router.push(href, { scroll: false });
    settle.current = () => {};
    if (!document.startViewTransition || reduced()) return go();
    const transition = startTransition(
      "lang",
      () =>
        new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 1200); // a slow page must not freeze the screen
          settle.current = () => {
            const done = () => {
              clearTimeout(timer);
              resolve();
            };
            if (to === "bn") void banglaFont().then(done);
            else done();
          };
          go();
        }),
    );
    transition.ready.catch(() => {}); // skipped, e.g. in a hidden tab: the page has changed all the same
  };

  return (
    <div
      className="lang"
      ref={root}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="lang-button"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={lang === "bn" ? "ভাষা পরিবর্তন করুন" : "Change language"}
        onClick={() => setOpen((v) => !v)}
      >
        <current.Flag />
        <span>{current.label}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul className="lang-menu" id="lang-menu" hidden={!open}>
        {options.map(({ code, label, Flag }) => {
          const href = localPath(path, code);
          return (
            <li key={code}>
              <NextLink
                href={href}
                hrefLang={code}
                lang={code}
                aria-current={code === lang || undefined}
                onClick={(e: MouseEvent) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  setOpen(false);
                  if (code !== lang) change(href + location.search, code); // keeps a technology filter
                }}
              >
                <Flag />
                <span>{label}</span>
              </NextLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
