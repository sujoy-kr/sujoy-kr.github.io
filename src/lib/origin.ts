import { groupLabels } from "@/data/labels";
import { basePath } from "./locale";

/** Where a project or design page was opened from, so that its back link can lead there. */
export type Origin = {
  /** English path and filters of the page that was left. */
  href: string;
  /** How far that page was scrolled. */
  place: number;
  /** How far down the screen the card was; unknown when the page was opened from another project. */
  spot?: number;
};

const KEY = "portfolio-origins";
let origins: Record<string, Origin> | null = null;

/** Kept for the tab only, by page, so that a reload and the browser's Back and Forward keep the back link. */
function load() {
  if (origins) return origins;
  try {
    origins = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Record<string, Origin>;
  } catch {
    origins = {};
  }
  // Entered by a shared link or a typed address: there is nothing to go back to.
  const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (entry?.type === "navigate" && !document.referrer.startsWith(`${location.origin}/`)) {
    delete origins[basePath(location.pathname)];
  }
  return origins;
}

export const originOf = (pathname: string): Origin | undefined => load()[basePath(pathname)];

export function setOrigin(pathname: string, origin: Origin | undefined) {
  const all = load();
  if (origin) all[basePath(pathname)] = origin;
  else delete all[basePath(pathname)];
  try {
    sessionStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* Without storage it still works until the page is reloaded. */
  }
}

/** "Systems & APIs" as it appears in the address: systems-apis. */
const slugOf = (group: string) => group.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** The project category an address asks for, if any. */
export const viewOf = (params: URLSearchParams) =>
  params.has("all") ? "All work" : (Object.keys(groupLabels).find((group) => slugOf(group) === params.get("group")) ?? null);

/** The address of the project list as it is being shown. */
export const listSearch = ({ view, tech, query }: { view: string | null; tech: string | null; query: string }) => {
  const parts = [
    view === "All work" ? "all" : view && `group=${slugOf(view)}`,
    tech && `tech=${encodeURIComponent(tech)}`,
    query.trim() && `q=${encodeURIComponent(query.trim())}`,
  ].filter(Boolean);
  return parts.length ? `?${parts.join("&")}` : "";
};

/** What the back link calls the page at `href`. */
export function originLabel(href: string): { en: string; bn: string } {
  const { pathname, searchParams } = new URL(href, "http://site");
  if (pathname === "/") return { en: "Home", bn: "হোম" };
  if (pathname === "/design/") return { en: "All designs", bn: "সব ডিজাইন" };
  if (pathname.startsWith("/articles/")) return pathname === "/articles/" ? { en: "All articles", bn: "সব লেখা" } : { en: "Article", bn: "লেখা" };
  if (pathname !== "/projects/") return { en: "Back", bn: "ফিরে যান" };
  const tech = searchParams.get("tech");
  if (tech) return { en: `Built with ${tech}`, bn: `${tech} দিয়ে বানানো` };
  const view = viewOf(searchParams);
  if (view === "All work") return { en: "All projects", bn: "সব প্রজেক্ট" };
  if (view) return { en: view, bn: groupLabels[view] };
  if (searchParams.get("q")) return { en: "Search results", bn: "খোঁজার ফলাফল" };
  return { en: "Featured", bn: groupLabels.Featured };
}
