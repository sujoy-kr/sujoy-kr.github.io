import type { Metadata } from "next";
import { DirectionalCard } from "@/components/DirectionalCard";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Thumb } from "@/components/Thumb";
import { Tx } from "@/components/Tx";
import { contributions } from "@/data/contributions";
import { bnNum } from "@/data/labels";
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
              itemListElement: contributions.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "CreativeWork",
                  name: c.prTitle,
                  url: c.prUrl,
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
          topic={{ en: "Open source", bn: "ওপেন সোর্স" }}
          en={[<>Merged into <em>other people’s projects.</em></>]}
          bn={[<>অন্যের প্রজেক্টে <em>আমার কাজ</em></>]}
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
          <DirectionalCard key={c.slug} className="article-card contribution">
            <a href={c.prUrl} className="card-image" target="_blank" rel="noopener noreferrer">
              <Thumb
                {...c.image}
                alt={
                  lang === "bn"
                    ? `GitHub-এ ${c.name}-এর পুল রিকোয়েস্ট #${c.pr}, “${c.prTitle}”, পাশে Merged লেখা`
                    : `GitHub page of ${c.name} pull request #${c.pr}, “${c.prTitle}”, marked Merged`
                }
                sizes="(min-width: 1180px) 620px, 100vw"
                priority={i === 0}
              />
            </a>
            <p className="card-meta">{c.repo}</p>
            <h2>
              <a href={c.prUrl} target="_blank" rel="noopener noreferrer">
                {c.name}
              </a>
            </h2>
            <div className="contribution-text">
              <p>
                <Tx en={c.overview.en} bn={c.overview.bn} />
              </p>
              <p>
                <strong>
                  <Tx en="What I did:" bn="আমি যা করেছি:" />
                </strong>{" "}
                <Tx en={c.work.en} bn={c.work.bn} />
              </p>
            </div>
            <ul className="article-facts">
              <li>
                <strong>
                  <Tx en={c.stars.toLocaleString("en-US")} bn={bnNum(c.stars)} />
                </strong>{" "}
                <Tx en="stars on GitHub" bn="GitHub স্টার" />
              </li>
              <li>
                <strong>#{c.pr}</strong> <Tx en="merged pull request" bn="মার্জ হওয়া পুল রিকোয়েস্ট" />
              </li>
            </ul>
            <span className="article-more" aria-hidden="true">
              <Tx en="See it on GitHub" bn="GitHub-এ দেখুন" />
              <Arrow diagonal />
            </span>
          </DirectionalCard>
        ))}
      </div>
    </main>
  );
}
