"use client";
import { useState } from "react";
import { groups, projects } from "@/data/projects";
import { bnNum, groupLabels } from "@/data/labels";
import { useLang } from "@/lib/lang";
import { ProjectCard } from "./ProjectCard";
import { Tx } from "./Tx";

export function ProjectExplorer() {
  const lang = useLang();
  const [group, setGroup] = useState<string>("All work");
  const [query, setQuery] = useState("");
  // Only animate after the visitor changes a filter, never on first paint.
  const [swaps, setSwaps] = useState(0);
  const shown = projects.filter(
    (p) =>
      (group === "All work" ||
        (group === "Featured" ? p.featured : p.group === group)) &&
      `${p.title} ${p.pitch} ${p.bn.pitch} ${p.technologies.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <div className="explorer-tools">
        <div className="filters" role="group" aria-label="Filter projects">
          {groups.map((g) => (
            <button key={g} aria-pressed={group === g} onClick={() => {
                if (g === group) return;
                setGroup(g);
                setSwaps((n) => n + 1);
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
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === "bn" ? "প্রজেক্ট বা টেকনোলজি খুঁজুন…" : "Search projects or technologies…"
          }
        />
      </div>
      <p className="results-meta" role="status" key={shown.length}>
        {lang === "bn"
          ? `${bnNum(shown.length)}টি প্রজেক্ট`
          : `${shown.length} project${shown.length === 1 ? "" : "s"}`}
      </p>
      {shown.length ? (
        <section>
          <h2 className="sr-only">
            <Tx en="Project list" bn="প্রজেক্টের তালিকা" />
          </h2>
          <div className={swaps ? "grid swapping" : "grid"} key={group}>
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      ) : (
        <div className="empty">
          <h2>
            <Tx en="No projects found." bn="এমন কোনো প্রজেক্ট পাওয়া গেল না।" />
          </h2>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setGroup("All work");
              setSwaps((n) => n + 1);
            }}
          >
            <Tx en="Reset filters" bn="ফিল্টার মুছে দিন" />
          </button>
        </div>
      )}
    </>
  );
}
