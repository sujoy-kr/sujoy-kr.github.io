"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./Link";
import { usePathname } from "next/navigation";
import { Tx } from "./Tx";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { useGlide } from "@/lib/glide";
import { useLang } from "@/lib/lang";
import { basePath } from "@/lib/locale";

const links = [
  { href: "/projects/", en: "Work", bn: "কাজ" },
  { href: "/design/", en: "Design", bn: "ডিজাইন" },
  { href: "/open-source/", en: "Open source", bn: "ওপেন সোর্স" },
  { href: "/articles/", en: "Articles", bn: "লেখা" },
  { href: "/about/", en: "About", bn: "আমার কথা" },
  { href: "/contact/", en: "Contact", bn: "যোগাযোগ" },
];

export function Header() {
  const pathname = usePathname();
  const bn = useLang() === "bn";
  const [menu, setMenu] = useState(false);
  const [used, setUsed] = useState(false); // the menu has been opened, so it may fade out

  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useGlide(nav, '[aria-current="page"]', pathname);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onPointerDown = (event: PointerEvent) => {
      // The other header buttons close it too, so the language list never opens on top of it.
      if (!(event.target as Element).closest("#site-nav, .menu-button")) setMenu(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        if (document.activeElement?.closest("#site-nav")) menuButton.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 821px)").matches) setMenu(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menu]);
  return (
    <header
      className="header"
      data-open={menu}
      data-used={used || undefined}
      onBlur={(event) => {
        // No related target: a press on something that takes no focus (any button in Safari), or another window.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}
    >
      <div className="header-glass" aria-hidden="true" />
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="sujoykr — Sujoy Karmakar, home">
          sujoy<span>kr</span>
        </Link>
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            className="menu-button"
            aria-expanded={menu}
            aria-controls="site-nav"
            aria-label={menu ? (bn ? "মেনু বন্ধ করুন" : "Close menu") : bn ? "মেনু খুলুন" : "Open menu"}
            onClick={() => {
              setUsed(true);
              setMenu((v) => !v);
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
        <nav id="site-nav" aria-label={bn ? "প্রধান মেনু" : "Main navigation"} ref={nav}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenu(false)}
              aria-current={
                basePath(pathname).startsWith(l.href.replace(/\/$/, ""))
                  ? "page"
                  : undefined
              }
            >
              <Tx en={l.en} bn={l.bn} />
            </Link>
          ))}
          <span className="nav-line" aria-hidden="true" />
        </nav>
      </div>
    </header>
  );
}
