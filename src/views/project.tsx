import { BackLink } from "@/components/BackLink";
import type { Metadata } from "next";
import Link from "@/components/Link";
import { Thumb } from "@/components/Thumb";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { projects } from "@/data/projects";
import projectSeo from "@/data/project-seo.json";
import { Gallery } from "@/components/Gallery";
import { Arrow } from "@/components/Icons";
import { TechTags } from "@/components/Tech";
import { ScrollHint } from "@/components/ScrollHint";
import { Tx } from "@/components/Tx";
import { groupLabels } from "@/data/labels";
import { ReclaimReadme } from "@/components/ReclaimReadme";
import { RepositoryLinks } from "@/components/RepositoryLinks";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, abs, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";
const COMPACT_GALLERIES = new Set(["lab", "gsg", "nextset", "medikart", "dermacare", "safoyana", "p2p-file-stream", "cse302-project", "reclaim", "car-shop-management-system", "client-portfolio", "university-of-apex-campus-network"]);
const GALLERY_COLUMNS: Record<string, number> = {
  gsg: 3,
  medikart: 3,
  dermacare: 3,
  safoyana: 3,
  "cse302-project": 3,
  "p2p-file-stream": 2,
  reclaim: 4,
  "car-shop-management-system": 2,
  "client-portfolio": 3,
  "university-of-apex-campus-network": 2,
};

export function metadata(lang: Lang, slug: string): Metadata {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  const { kind, kindBn, description } = projectSeo[slug as keyof typeof projectSeo];
  const [what, text] = lang === "bn" ? [kindBn, `${kindBn || project.title}। ${project.bn.overview}`] : [kind, description];
  return pageMetadata({
    lang,
    title: what ? `${project.title}: ${what}` : project.title,
    description: text,
    path: `/projects/${project.slug}/`,
    type: "article",
    image: {
      src: project.thumbnail,
      width: project.thumbnailWidth,
      height: project.thumbnailHeight,
      alt: `${project.title} — project by ${NAME}`,
    },
    keywords: [project.title, `${project.title} ${NAME}`, ...project.displayTechnologies],
  });
}

export default function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const url = pageUrl(`/projects/${p.slug}/`, lang);
  const article = articles.find((a) => a.project === p.slug);
  // Projects without bespoke artwork use a generated SVG card; give them a gradient instead.
  const hasArtwork = !p.thumbnail.endsWith(".svg");
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
    <main id="main" className="wrap page detail">
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            "@id": abs(`/projects/${p.slug}/`) + "#project",
            name: p.title,
            headline: p.title,
            description: lang === "bn" ? `${p.bn.pitch} ${p.bn.overview}` : `${p.pitch} ${p.overview}`,
            url,
            image: abs(p.thumbnail),
            thumbnailUrl: abs(p.thumbnail),
            author: { "@id": `${SITE_URL}/#person` },
            creator: { "@id": `${SITE_URL}/#person` },
            keywords: p.displayTechnologies.join(", "),
            genre: p.group,
            inLanguage: lang,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntityOfPage: url,
            ...(p.github ? { codeRepository: p.github } : {}),
            sameAs: [p.github, p.liveUrl].filter(Boolean),
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "প্রজেক্ট" : "Projects", path: "/projects/" },
            { name: p.title, path: `/projects/${p.slug}/` },
          ]),
        ]}
      />
      <div
        className={`detail-backdrop ${hasArtwork ? "" : "detail-backdrop-gradient"}`}
        aria-hidden="true"
      >
        {hasArtwork && (
          <Thumb
            className={`detail-backdrop-img ${p.thumbnailOverlayBaked ? "" : "thumbnail-overlay"}`}
            src={p.thumbnail}
            alt=""
            width={p.thumbnailWidth}
            height={p.thumbnailHeight}
            priority
            sizes="100vw"
          />
        )}
      </div>
      <BackLink />
      <header className={`detail-head ${hasArtwork ? "" : "detail-head-compact"}`}>
        <p className="eyebrow">
          <Tx en={p.group} bn={groupLabels[p.group] ?? p.group} />
        </p>
        <h1>{p.title}</h1>
        <p className="lead">
          <Tx en={p.pitch} bn={p.bn.pitch} />
        </p>
        <RepositoryLinks project={p} />
      </header>
      <section className="story">
        <div>
          <h2>
            <Tx en="Overview" bn="গল্পটা কী" />
          </h2>
          <p className="muted-note">
            <Tx en="Designed around " bn="যাঁদের কথা ভেবে: " />
            <Tx en={p.audience} bn={p.bn.audience} />
          </p>
        </div>
        <div>
          <p className="story-lead">
            <Tx en={p.overview} bn={p.bn.overview} />
          </p>
          <ul className="highlights">
            {p.highlights.map((h, i) => (
              <li key={h}>
                <Tx en={h} bn={p.bn.highlights[i] ?? h} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="story">
        <div>
          <h2>
            {p.displayTechnologies.length ? (
              <Tx en="Engineering" bn="ইঞ্জিনিয়ারিং" />
            ) : (
              <Tx en="Approach" bn="যেভাবে বানানো" />
            )}
          </h2>
        </div>
        <div>
          <p className="story-body">
            <Tx en={p.engineering} bn={p.bn.engineering} />
          </p>
          {p.details && p.details.length > 0 && (
            <ul className="highlights">
              {p.details.map((d, i) => (
                <li key={d}>
                  <Tx en={d} bn={p.bn.details?.[i] ?? d} />
                </li>
              ))}
            </ul>
          )}
          {p.displayTechnologies.length > 0 && (
            <TechTags names={p.displayTechnologies} />
          )}
          {article && (
            <p className="story-article">
              <Tx en="What I found with it: " bn="এটা দিয়ে যা জানলাম: " />
              <Link href={`/articles/${article.slug}/`}>
                <Tx en={article.title.en} bn={article.title.bn} />
              </Link>
            </p>
          )}
        </div>
      </section>
      {p.slug === "reclaim" && <ReclaimReadme />}
      {p.images.length > 0 && (
        <section id="gallery" className="gallery-section">
          <h2>
            <Tx en="Gallery" bn="ছবিতে দেখুন" />
          </h2>
          <Gallery key={p.slug} project={p} compact={COMPACT_GALLERIES.has(p.slug)} wideColumns={GALLERY_COLUMNS[p.slug] ?? 4} />
        </section>
      )}
      <nav className="next-project" aria-label="Next project">
        <span>
          <Tx en="Next project" bn="পরের প্রজেক্ট" />
        </span>
        <Link href={`/projects/${next.slug}/`}>
          {next.title}
          <Arrow />
        </Link>
      </nav>
    </main>
    <ScrollHint key={p.slug} />
    </>
  );
}
