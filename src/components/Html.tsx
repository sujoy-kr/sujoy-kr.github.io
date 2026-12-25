"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/lang";

/** The <html> element, with `lang` following the address in the static files and while browsing. */
export function Html({ className, children }: { className: string; children: ReactNode }) {
  return (
    <html lang={useLang()} suppressHydrationWarning data-scroll-behavior="smooth" className={className}>
      {children}
    </html>
  );
}
