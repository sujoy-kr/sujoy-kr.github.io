"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { originLabel, originOf } from "@/lib/origin";
import Link from "./Link";
import { Tx } from "./Tx";

const never = () => () => {};

/** Leads back to the page this one was opened from. Empty, but keeping its space, when there is none: a shared link. */
export function BackLink() {
  const pathname = usePathname();
  const href = useSyncExternalStore(
    never,
    () => originOf(pathname)?.href ?? null,
    () => null,
  );
  if (!href) return <span className="back-link" aria-hidden="true" />;
  return (
    <Link className="back-link" href={href}>
      <span aria-hidden="true">←</span> <Tx {...originLabel(href)} />
    </Link>
  );
}
