import { GradientBackdrop } from "@/components/GradientBackdrop";
import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/projects";
import type { Lang } from "@/lib/locale";
import { breadcrumbs, NAME, SITE_URL, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "প্রজেক্ট: ওয়েব ও অ্যান্ড্রয়েড অ্যাপ" : "Projects: Web & Android Apps",
  description: lang === "bn" ? "সুজয় কর্মকারের প্রজেক্ট: ওয়েব অ্যাপ, ক্লায়েন্টের ওয়েবসাইট, অ্যান্ড্রয়েড অ্যাপ, ডেটা টুল ও ব্যাকএন্ড সিস্টেম, আর প্রতিটির পেছনের টেকনোলজি।" : `Projects by ${NAME}: web applications, client websites, Android apps, data tools and backend systems, with the technology behind each one.`,
  path: "/projects/",
  keywords: ["Sujoy Karmakar projects", "Sujoy Karmakar GitHub", "full-stack projects"],
});

export default function Projects({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: `Projects by ${NAME}`,
            url: pageUrl("/projects/", lang),
            inLanguage: lang,
            author: { "@id": `${SITE_URL}/#person` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: pageUrl(`/projects/${p.slug}/`, lang),
                name: p.title,
              })),
            },
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "প্রজেক্ট" : "Projects", path: "/projects/" },
          ]),
        ]}
      />
      <header className="page-head">
        <Headline
          en={[<>Things I’ve <em>built.</em></>]}
          bn={[<>এ পর্যন্ত <em>যা যা বানিয়েছি</em></>]}
        />
        <p className="lead">
          <Tx
            en="Business workflows, mobile companions, and ideas explored in code."
            bn="কোনোটা ক্লায়েন্টের ব্যবসার জন্য, কোনোটা ক্লাসের প্রজেক্ট, আর কোনোটা স্রেফ নিজের কৌতূহলে। নাম বা টেকনোলজি লিখে খুঁজেও দেখতে পারেন।"
          />
        </p>
      </header>
      <ProjectExplorer />
    </main>
  );
}
