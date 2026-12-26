"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { findTechnology, groups, projects } from "@/data/projects";
import { bnNum, groupLabels } from "@/data/labels";
import { useGlide } from "@/lib/glide";
import { useLang } from "@/lib/lang";
import { EASE, reduced } from "@/lib/motion";
import { listSearch, viewOf } from "@/lib/origin";
import { ProjectCard } from "./ProjectCard";
import { Tx } from "./Tx";

const cardsOf = (list: HTMLElement | null) => [...(list?.querySelectorAll<HTMLElement>("[data-slug]") ?? [])];
const near = (box: DOMRect) => box.bottom > -100 && box.top < innerHeight + 100;

/**
 * Moves the cards from where they were (`before`) to their places in the new selection. Cards that join it, or come
 * from far off screen, fade in; cards that left it fade out as copies on top.
 */
function rearrange(list: HTMLElement, before: Map<string, { card: HTMLElement; box: DOMRect }>) {
  const cards = cardsOf(list);
  cards.forEach((card) => card.getAnimations().forEach((a) => a.id === "rearrange" && a.cancel()));
  list.querySelectorAll(".card-ghost").forEach((ghost) => ghost.remove());
  // Read every position first, then animate, so the browser lays the page out only once.
  const places = cards.map((card) => ({ card, box: card.getBoundingClientRect(), old: before.get(card.dataset.slug!) }));
  const origin = list.getBoundingClientRect();
  let joined = 0;
  for (const { card, box, old } of places) {
    before.delete(card.dataset.slug!);
    if (!near(box)) continue;
    if (old && near(old.box)) {
      const [x, y] = [old.box.left - box.left, old.box.top - box.top];
      if (Math.abs(x) + Math.abs(y) < 1) continue;
      // Above the cards that fade in and out around it.
      card.animate(
        [{ translate: `${x}px ${y}px`, zIndex: 2 }, { translate: "0 0", zIndex: 2 }],
        { id: "rearrange", duration: 550, easing: EASE },
      );
    } else {
      card.animate([{ opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1 }], {
        id: "rearrange",
        duration: 450,
        delay: 160 + Math.min(joined++, 8) * 35,
        easing: EASE,
        fill: "backwards",
      });
    }
  }
  for (const { card, box } of before.values()) {
    if (!near(box)) continue;
    const ghost = card.cloneNode(true) as HTMLElement;
    ghost.classList.add("card-ghost");
    ghost.removeAttribute("data-slug");
    ghost.inert = true;
    ghost.setAttribute("aria-hidden", "true");
    Object.assign(ghost.style, {
      left: `${box.left - origin.left}px`,
      top: `${box.top - origin.top}px`,
      width: `${box.width}px`,
      height: `${box.height}px`,
    });
    list.append(ghost);
    const fade = ghost.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.96 }], { duration: 220, easing: "ease-out", fill: "forwards" });
    fade.finished.then(() => ghost.remove(), () => ghost.remove());
  }
}

/** Reports the filters in the address. On its own so that the project list itself stays in the static HTML. */
function AddressParams({ onChange }: { onChange: (search: string) => void }) {
  const search = useSearchParams().toString();
  useLayoutEffect(() => onChange(search), [search, onChange]);
  return null;
}

export function ProjectExplorer() {
  const lang = useLang();
  /** The category asked for. Without one: the featured projects, or everything once the visitor searches. */
  const [view, setView] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState<string | null>(null);
  /** The filters live in the address, so that Back and a project's back link return to the same list. */
  const [address, setAddress] = useState("");
  const written = useRef(""); // the search text the address has
  const filters = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  // Card positions just before a change; empty on first paint, which has its own entrance.
  const before = useRef<Map<string, { card: HTMLElement; box: DOMRect }> | null>(null);
  const searching = query.trim() !== "" || tech !== null;
  const group = view ?? (searching ? "All work" : "Featured");
  const shown = projects.filter(
    (p) =>
      (group === "All work" ||
        (group === "Featured" ? p.featured : p.group === group)) &&
      (!tech || p.technologies.includes(tech)) &&
      `${p.title} ${p.pitch} ${p.bn.pitch} ${p.technologies.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const remember = () => {
    before.current = reduced()
      ? null
      : new Map(cardsOf(list.current).map((card) => [card.dataset.slug!, { card, box: card.getBoundingClientRect() }]));
  };
  const read = useCallback((search: string) => {
    const params = new URLSearchParams(search);
    setAddress(search);
    setTech(findTechnology(params.get("tech") ?? "") ?? null);
    setView(viewOf(params));
    const text = params.get("q") ?? "";
    // Not while a newer search is already being written.
    if (text !== written.current && search === new URLSearchParams(location.search).toString()) {
      written.current = text;
      setQuery(text);
    }
  }, []);
  const write = (next: { view: string | null; tech: string | null; query: string }) => {
    written.current = next.query.trim();
    window.history.replaceState(null, "", location.pathname + listSearch(next));
  };
  // The address follows the search box once typing pauses; browsers limit how often it may change.
  useEffect(() => {
    if (query.trim() === written.current) return;
    const timer = setTimeout(() => write({ view, tech, query }), 250);
    return () => clearTimeout(timer);
  }, [query, view, tech]);
  useGlide(filters, '[aria-pressed="true"]', `${group} ${lang}`);
  // On phones the filters are one swipeable row: bring the selected one, and a neighbour to go on to, into view.
  useEffect(() => {
    const row = filters.current;
    const button = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !button || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: reduced() ? "auto" : "smooth",
    });
  }, [group, lang]);
  const selection = shown.map((p) => p.slug).join();
  useLayoutEffect(() => {
    if (list.current && before.current) rearrange(list.current, before.current);
    before.current = null;
  }, [selection]);
  return (
    <>
      <Suspense>
        <AddressParams onChange={read} />
      </Suspense>
      <div className="explorer-tools" data-address={address}>
        <div className="filters" role="group" aria-label={lang === "bn" ? "প্রজেক্ট বাছাই করুন" : "Filter projects"} ref={filters}>
          <span className="filter-pill" aria-hidden="true" />
          {groups.map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => {
                if (g === group) return;
                remember();
                const next = g === "Featured" && !searching ? null : g;
                setView(next);
                write({ view: next, tech, query });
              }}>
              <Tx en={g} bn={groupLabels[g]} />
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search"
          aria-label={lang === "bn" ? "প্রজেক্ট খুঁজুন" : "Search projects"}
          value={query}
          onChange={(e) => {
            remember();
            setQuery(e.target.value);
          }}
          placeholder={
            lang === "bn" ? "প্রজেক্ট বা টেকনোলজি খুঁজুন…" : "Search projects or technologies…"
          }
        />
      </div>
      {tech && (
        <button
          type="button"
          className="tech-filter"
          aria-label={lang === "bn" ? `${tech} ফিল্টার সরান` : `Remove filter: ${tech}`}
          onClick={() => {
            remember();
            write({ view, tech: null, query });
          }}
        >
          <Tx en={`Built with ${tech}`} bn={`${tech} দিয়ে বানানো`} />
          <span aria-hidden="true">×</span>
        </button>
      )}
      <p className="results-meta" role="status" key={shown.length}>
        {lang === "bn"
          ? `${bnNum(shown.length)}টি ${group === "Featured" ? "সেরা " : ""}প্রজেক্ট`
          : `${shown.length} ${group === "Featured" ? "featured " : ""}project${shown.length === 1 ? "" : "s"}`}
      </p>
      {shown.length ? (
        <section className="project-list" ref={list}>
          <h2 className="sr-only">
            <Tx en="Project list" bn="প্রজেক্টের তালিকা" />
          </h2>
          <div className="grid">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      ) : (
        <div className="empty">
          <h2>
            <Tx en="No projects found." bn="এই নামে কিছু পেলাম না। অন্য কিছু লিখে দেখুন।" />
          </h2>
          <button
            className="button"
            onClick={() => {
              remember();
              setQuery("");
              setView(null);
              write({ view: null, tech: null, query: "" });
            }}
          >
            <Tx en="Reset filters" bn="সব প্রজেক্ট দেখান" />
          </button>
        </div>
      )}
    </>
  );
}
