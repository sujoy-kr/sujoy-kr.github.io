import { GradientBackdrop } from "@/components/GradientBackdrop";
import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/projects";
import { abs, breadcrumbs, NAME, SITE_URL, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: `Projects by ${NAME}: web applications, client websites, Android apps, data tools and backend systems, with the technology behind each one.`,
  path: "/projects/",
  keywords: ["Sujoy Karmakar projects", "Sujoy Karmakar GitHub", "full-stack projects"],
});

export default function Projects() {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: `Projects by ${NAME}`,
            url: abs("/projects/"),
            author: { "@id": `${SITE_URL}/#person` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: abs(`/projects/${p.slug}/`),
                name: p.title,
              })),
            },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects/" },
          ]),
        ]}
      />
      <header className="page-head">
        <Headline
          en={[<>Things I’ve <em>built.</em></>]}
          bn={[<>যা যা <em>বানিয়েছি।</em></>]}
        />
        <p className="lead">
          <Tx
            en="Business workflows, mobile companions, and ideas explored in code."
            bn="ব্যবসার কাজ সামলানোর সিস্টেম, মোবাইল অ্যাপ, আর কোড লিখে পরখ করা নানা আইডিয়া।"
          />
        </p>
      </header>
      <ProjectExplorer />
    </main>
  );
}
