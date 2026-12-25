import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import Link from "@/components/Link";
import { ProjectCard } from "@/components/ProjectCard";
import { Tx } from "@/components/Tx";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import type { Lang } from "@/lib/locale";
import { SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export function metadata(lang: Lang, slug: string): Metadata {
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    lang,
    title: service.title[lang],
    description: service.description[lang],
    path: `/services/${slug}/`,
  });
}

export default function ServicePage({ lang, slug }: { lang: Lang; slug: string }) {
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  const url = pageUrl(`/services/${s.slug}/`, lang);
  const work = s.projects.flatMap((project) => projects.filter((p) => p.slug === project));
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: s.title[lang],
            serviceType: s.name.en,
            description: s.description[lang],
            url,
            provider: { "@id": `${SITE_URL}/#person` },
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "সেবা" : "Services", path: "/services/" },
            { name: s.name[lang], path: `/services/${s.slug}/` },
          ]),
        ]}
      />
      <Link className="back-link" href="/services/">
        ← <Tx en="All services" bn="সব সেবা" />
      </Link>
      <header className="page-head">
        <Headline
          en={[s.heading.en[0], <em key="em">{s.heading.en[1]}</em>]}
          bn={[s.heading.bn[0], <em key="em">{s.heading.bn[1]}</em>]}
        />
        <p className="lead">
          <Tx {...s.lead} />
        </p>
        <div className="actions service-actions">
          <Link className="button primary" href="/contact/">
            <Tx en="Tell me about your project" bn="আপনার কাজের কথা জানান" />
            <Arrow />
          </Link>
        </div>
      </header>
      <section className="story">
        <div>
          <h2>
            <Tx en="What you get" bn="যা যা পাবেন" />
          </h2>
        </div>
        <div>
          <p className="story-lead">
            <Tx {...s.experience} />
          </p>
          <ul className="highlights">
            {s.includes.en.map((item, i) => (
              <li key={item}>
                <Tx en={item} bn={s.includes.bn[i]} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>
            <Tx en="Related work" bn="এ ধরনের কাজ" />
          </h2>
          <Link className="text-link" href="/projects/">
            <Tx en="All projects" bn="সব প্রজেক্ট" />
            <Arrow />
          </Link>
        </div>
        <div className="grid">
          {work.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section>
        <div className="section-head">
          <h2>
            <Tx en="Common questions" bn="সাধারণ প্রশ্ন" />
          </h2>
        </div>
        <div className="services">
          {s.questions.map((q) => (
            <div key={q.title.en}>
              <h3>
                <Tx {...q.title} />
              </h3>
              <p>
                <Tx {...q.text} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
