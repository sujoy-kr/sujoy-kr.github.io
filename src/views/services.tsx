import type { Metadata } from "next";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Headline } from "@/components/Headline";
import { Arrow } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import Link from "@/components/Link";
import { Tx } from "@/components/Tx";
import { services } from "@/data/services";
import type { Lang } from "@/lib/locale";
import { SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

const NAME_OF_PAGE: Record<Lang, string> = { en: "Services", bn: "সেবা" };

export const metadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title: lang === "bn" ? "ওয়েব ডেভেলপমেন্ট সেবা" : "Web Development Services",
    description:
      lang === "bn"
        ? "সুজয় কর্মকারের ওয়েব ডেভেলপমেন্ট সেবা: ব্যবসার ওয়েবসাইট, ই-কমার্স আর Next.js ওয়েব অ্যাপ। সঙ্গে প্রতিটির সত্যিকারের কাজের উদাহরণ।"
        : "Web development services by Sujoy Karmakar in Bangladesh: business websites, e-commerce and Next.js web applications, each with real projects to look at.",
    path: "/services/",
  });

export default function Services({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: NAME_OF_PAGE[lang],
            url: pageUrl("/services/", lang),
            inLanguage: lang,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: pageUrl(`/services/${s.slug}/`, lang),
                name: s.name[lang],
              })),
            },
          },
          breadcrumbs(lang, [{ name: NAME_OF_PAGE[lang], path: "/services/" }]),
        ]}
      />
      <header className="page-head">
        <Headline
          en={[<>Web development, <em>start to finish.</em></>]}
          bn={[<>ওয়েব ডেভেলপমেন্ট, <em>শুরু থেকে শেষ।</em></>]}
        />
        <p className="lead">
          <Tx
            en="Three kinds of work I do most often, for clients in Bangladesh and abroad."
            bn="যে তিন ধরনের কাজ সবচেয়ে বেশি করি, দেশ ও দেশের বাইরের ক্লায়েন্টদের জন্য।"
          />
        </p>
      </header>
      <div className="services">
        {services.map((s) => (
          <div key={s.slug}>
            <h2>
              <Link href={`/services/${s.slug}/`}>
                <Tx {...s.name} />
              </Link>
            </h2>
            <p>
              <Tx {...s.summary} />
            </p>
            <Link className="text-link" href={`/services/${s.slug}/`} aria-label={`${lang === "bn" ? "বিস্তারিত" : "Details"}: ${s.name[lang]}`}>
              <Tx en="Details" bn="বিস্তারিত" />
              <Arrow />
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
