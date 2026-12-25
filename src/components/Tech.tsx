import type { ReactNode } from "react";
import { findTechnology } from "@/data/projects";
import { TechLink } from "./TechLink";

/** The content of a technology pill: a link to its projects, or plain text when there are none. */
export function Tech({ name, children = name }: { name: string; children?: ReactNode }) {
  const known = findTechnology(name);
  return known ? <TechLink name={known}>{children}</TechLink> : children;
}
