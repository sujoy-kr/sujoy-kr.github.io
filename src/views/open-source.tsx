import type { Metadata } from "next";
import { DirectionalCard } from "@/components/DirectionalCard";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { Arrow, Github } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Thumb } from "@/components/Thumb";
import { Tx } from "@/components/Tx";
import { contributions } from "@/data/contributions";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "ওপেন সোর্সে অবদান" : "Open Source Contributions",
  description: lang === "bn" ? "ওপেন সোর্স প্রজেক্টে সুজয় কর্মকারের মার্জ হওয়া পুল রিকোয়েস্ট: কোন প্রজেক্ট, কী কাজ করেছেন, আর GitHub-এ তার প্রমাণ।" : `Open source contributions by ${NAME}: merged pull requests, what each one changed, and the proof on GitHub.`,
  path: "/open-source/",
  keywords: ["Sujoy Karmakar open source", "sujoy-kr GitHub", "merged pull requests", ...contributions.map((c) => c.name)],
});

export default function OpenSource({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: `Open source contributions by ${NAME}`,
            url: pageUrl("/open-source/", lang),
            inLanguage: lang,
            author: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: contributions.flatMap((c) => c.prs.map((p) => ({ c, p }))).map(({ c, p }, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "CreativeWork",
                  name: p.title[lang],
                  url: p.url,
                  author: { "@id": `${SITE_URL}/#person` },
                  isPartOf: {
                    "@type": "SoftwareSourceCode",
                    name: c.name,
                    description: c.overview[lang],
                    codeRepository: c.repoUrl,
                    programmingLanguage: c.language,
                  },
                },
              })),
            },
          },
          breadcrumbs(lang, [{ name: lang === "bn" ? "ওপেন সোর্স" : "Open source", path: "/open-source/" }]),
        ]}
      />
      <header className="page-head">
        <Headline
          en={[<>My work in <em>open source.</em></>]}
          bn={[<>ওপেন সোর্সে <em>আমার কাজ</em></>]}
        />
        <p className="lead">
          <Tx
            en="Pull requests that the maintainers merged. Each one links to GitHub, so you can check it yourself."
            bn="এই পুল রিকোয়েস্টগুলো প্রজেক্টের মেইনটেইনাররা মার্জ করেছেন। প্রতিটির সঙ্গে GitHub-এর লিংক আছে, চাইলে নিজেই মিলিয়ে দেখুন।"
          />
        </p>
      </header>
      <div className="article-list">
        {contributions.map((c, i) => (
          <DirectionalCard key={c.slug} className={`article-card contribution${c.prs.length > 1 ? " contribution-group" : ""}`}>
            <a href={c.repoUrl} className="card-image" target="_blank" rel="noopener noreferrer">
              <Thumb
                {...c.image}
                alt={
                  lang === "bn"
                    ? `GitHub-এ ${c.repo} রিপোজিটরির কার্ড: বিবরণ, কন্ট্রিবিউটর, স্টার ও ফর্কের সংখ্যা`
                    : `GitHub card of ${c.repo} with its description, contributors, stars and forks`
                }
                sizes="(min-width: 1180px) 620px, 100vw"
                priority={i === 0}
              />
            </a>
            <p className="card-meta">
              <Tx
                en={`${c.prs.length} merged PR${c.prs.length > 1 ? "s" : ""}`}
                bn={`মার্জ হওয়া PR: ${c.prs.length.toLocaleString("bn-BD")}টি`}
              />
            </p>
            <h2>
              <a href={c.repoUrl} target="_blank" rel="noopener noreferrer">
                {c.name}
              </a>
            </h2>
            <p>
              <Tx en={c.overview.en} bn={c.overview.bn} />
            </p>
            <div className="contribution-prs">
              {c.prs.map((p) => (
                <section key={p.pr} className="contribution-pr">
                  <h3>
                    <Tx en={p.title.en} bn={p.title.bn} />
                  </h3>
                  <p>
                    <Tx en={p.work.en} bn={p.work.bn} />
                  </p>
                  {p.example && (
                    <p className="contribution-example">
                      <span>
                        <Tx en="Before" bn="আগে" /> <code>{p.example.before}</code>
                      </span>
                      <span>
                        <Tx en="After" bn="এখন" /> <code>{p.example.after}</code>
                      </span>
                    </p>
                  )}
                  <div className="contribution-links">
                    <a href={p.url} className="button primary article-more" target="_blank" rel="noopener noreferrer">
                      <Github size={20} />
                      <Tx en={`See merged PR #${p.pr}`} bn={`মার্জ হওয়া PR #${p.pr} দেখুন`} />
                      <Arrow diagonal />
                    </a>
                    {p.result && (
                      <a className="button" href={p.result.url[lang]} target="_blank" rel="noopener noreferrer">
                        <Tx en={p.result.label.en} bn={p.result.label.bn} />
                        <Arrow diagonal />
                      </a>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </DirectionalCard>
        ))}
      </div>
    </main>
  );
}
