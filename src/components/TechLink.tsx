"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/lang";
import Link from "./Link";

/** Opens the project list showing only what was built with `name`. Its hit area covers the whole pill (globals.css). */
export function TechLink({ name, children }: { name: string; children: ReactNode }) {
  const title = useLang() === "bn" ? `${name} দিয়ে বানানো প্রজেক্ট দেখুন` : `See projects built with ${name}`;
  return (
    <Link className="tech-link" href={`/projects/?tech=${encodeURIComponent(name)}`} title={title} prefetch={false}>
      {children}
    </Link>
  );
}
