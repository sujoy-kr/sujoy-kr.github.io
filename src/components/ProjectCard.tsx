import Link from "./Link";
import { Thumb } from "./Thumb";
import type { Project } from "@/data/projects";
import { groupLabels, repoLabels } from "@/data/labels";
import { Arrow, Github } from "./Icons";
import { Tech } from "./Tech";
import { Tx } from "./Tx";
import { DirectionalCard } from "./DirectionalCard";

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <DirectionalCard data-slug={p.slug}>
      <div className="card-media">
        <Link
          href={`/projects/${p.slug}/`}
          className="card-image"
          aria-label={p.title}
        >
          <Thumb
            className="thumbnail-dim"
            src={p.thumbnail}
            alt={`${p.title} — ${p.imageAlt}`}
            width={p.thumbnailWidth}
            height={p.thumbnailHeight}
            sizes="(min-width: 960px) 360px, (min-width: 600px) 50vw, 100vw"
          />
        </Link>
        <CardLinks project={p} />
      </div>
      <div className="card-meta">
        <Tx en={p.group} bn={groupLabels[p.group] ?? p.group} />
      </div>
      <h3>
        <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
      </h3>
      <p>
        <Tx en={p.pitch} bn={p.bn.pitch} />
      </p>
      {p.displayTechnologies.length > 0 && (
        <ul className="tags">
          {p.displayTechnologies.slice(0, 4).map((t) => (
            <li key={t}>
              <Tech name={t} />
            </li>
          ))}
        </ul>
      )}
    </DirectionalCard>
  );
}

/** Hover overlay with the repository and website links shown on a project thumbnail. */
export function CardLinks({ project: p }: { project: Project }) {
  if (p.repositories.length === 0 && !p.liveUrl) return null;
  return (
    <div className="card-repos">
      {p.repositories.map((r) => (
        <a
          key={r.url}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-repo"
          aria-label={`${p.title}: ${r.label} (GitHub)`}
        >
          <Github size={18} />
          <span>
            {p.repositories.length > 1 ? (
              <Tx en={r.label} bn={repoLabels[r.label] ?? r.label} />
            ) : (
              "GitHub"
            )}
          </span>
        </a>
      ))}
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="card-repo"
          aria-label={`${p.title}: website`}
        >
          <Tx en="Website" bn="ওয়েবসাইট" />
          <Arrow diagonal />
        </a>
      )}
    </div>
  );
}
