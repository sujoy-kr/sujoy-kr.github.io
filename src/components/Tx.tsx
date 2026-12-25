"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/lang";

/** Renders the text in the language of the page; each language has its own address (see lib/locale.ts). */
export function Tx({ en, bn }: { en: ReactNode; bn: ReactNode }) {
  const lang = useLang();
  return <span data-l={lang}>{lang === "bn" ? bn : en}</span>;
}
