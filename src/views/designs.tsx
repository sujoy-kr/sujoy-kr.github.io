import { GradientBackdrop } from "@/components/GradientBackdrop";
import type { Metadata } from "next";
import { designs } from "@/data/designs";
import { DesignCard } from "@/components/DesignCard";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/locale";
import { breadcrumbs, NAME, SITE_URL, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "ইউআই ডিজাইন" : "UI Design",
  description: lang === "bn" ? "সুজয় কর্মকারের ইউআই ডিজাইন: ল্যান্ডিং পেজ, প্রোডাক্ট পেজ, ড্যাশবোর্ড আর অ্যাপের কনসেপ্ট।" : `UI design by ${NAME}: landing pages, product pages, dashboards and app concepts.`,
  path: "/design/",
  image: { ...designs[0].thumbnail, alt: `${designs[0].title} — UI design by ${NAME}` },
  keywords: ["Sujoy Karmakar design", "UI design portfolio", "landing page design"],
});

// Strongest, most business-relevant work first.
const DISPLAY_ORDER = [
  "web-dashboard-ui-design",
  "finance-website-ui-design",
  "real-estate-landing-page",
  "agency-website-landing-page-design",
  "ios-weather-app-design",
  "interior-design-website-landing-page",
  "veloce-bike-home-page",
  "honda-cbr-landing-page",
  "apex-footwear-ltd-landing-page-design",
  "csgo-knife-marketplace-concept-design",
  "pottery-website-product-page",
  "jack-daniels-whisky-product-page",
  "white-slate-cube-product-page-ui-design",
  "prothom-alo-landing-page",
  "mv-agusta-rush-motorcycle-product-page",
  "apple-iphone-13-alpine-green-product-page-ui-design",
  "headphone-product-page-ui-design",
  "unique-404-error-page-design",
];
const ordered = [...designs].sort(
  (a, b) => DISPLAY_ORDER.indexOf(a.slug) - DISPLAY_ORDER.indexOf(b.slug),
);

export default function Designs({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: `UI design by ${NAME}`,
            url: pageUrl("/design/", lang),
            inLanguage: lang,
            author: { "@id": `${SITE_URL}/#person` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: ordered.map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: pageUrl(`/design/${d.slug}/`, lang),
                name: d.title,
              })),
            },
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "ডিজাইন" : "Design", path: "/design/" },
          ]),
        ]}
      />
      <header className="page-head">
        <Headline
          en={[<>Interfaces I’ve <em>designed.</em></>]}
          bn={[<>কোডের আগে <em>যা এঁকেছি</em></>]}
        />
        <p className="lead">
          <Tx
            en="Landing pages, product pages, dashboards and app concepts, first shared on Dribbble."
            bn="মোটরসাইকেল থেকে মাটির হাঁড়ি, আবহাওয়ার অ্যাপ থেকে খবরের কাগজ: নানা বিষয় নিয়ে করা ইউআই ডিজাইন। প্রথম প্রকাশ Dribbble-এ।"
          />
        </p>
      </header>
      <section>
        <h2 className="sr-only">
          <Tx en="All designs" bn="সব ডিজাইন" />
        </h2>
        <div className="grid">
          {ordered.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </section>
    </main>
  );
}
