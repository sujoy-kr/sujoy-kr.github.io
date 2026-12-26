import type { ReactNode } from "react";
import { findTechnology } from "@/data/projects";
import { brandIconName } from "@/lib/brand-icons";
import { BrandLogo } from "./BrandBadge";
import { TechLink } from "./TechLink";

/** The content of a technology pill: a link to its projects, or plain text when there are none. */
export function Tech({ name, children = name }: { name: string; children?: ReactNode }) {
  const known = findTechnology(name);
  return known ? <TechLink name={known}>{children}</TechLink> : children;
}

/** Row of technology pills, each with its logo. Technologies without a logo are left out; search still finds them. */
export function TechTags({ names }: { names: string[] }) {
  const shown = names.filter(brandIconName);
  if (!shown.length) return null;
  return (
    <ul className="tags">
      {shown.map((name) => (
        <li key={name}>
          <Tech name={name}>
            <BrandLogo name={name} />
            {name}
          </Tech>
        </li>
      ))}
    </ul>
  );
}
