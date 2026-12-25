import type { Metadata } from "next";
import { CvViewer } from "@/components/CvViewer";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { cvUrl } from "@/lib/cv";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "সিভি" : "CV",
  description: lang === "bn" ? "ফুল-স্ট্যাক ডেভেলপার সুজয় কর্মকারের সিভি দেখুন বা নামিয়ে নিন: কাজের অভিজ্ঞতা, টেকনিক্যাল দক্ষতা, পড়াশোনা আর বাছাই করা প্রজেক্ট।" : `View or download the CV of ${NAME}, a full-stack developer from Bangladesh: work experience, technical skills, education and selected projects.`,
  path: "/cv/",
  type: "profile",
  keywords: ["Sujoy Karmakar CV", "Sujoy Karmakar resume", "full-stack developer CV Bangladesh"],
});

export default function Cv({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "ProfilePage",
            url: pageUrl("/cv/", lang),
            inLanguage: lang,
            name: `CV of ${NAME}`,
            mainEntity: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "আমার কথা" : "About", path: "/about/" },
            { name: lang === "bn" ? "সিভি" : "CV", path: "/cv/" },
          ]),
        ]}
      />
      <Headline
        en={[<>My <em>CV.</em></>]}
        bn={[<>এক নজরে <em>আমার সিভি</em></>]}
      />
      <p className="lead">
        <Tx
          en="My work experience, technical skills, education and selected projects. Read it here or download the PDF."
          bn="কোথায় কাজ করেছি, কী পারি, কী পড়েছি, আর কী কী বানিয়েছি, সব এখানে। পেজেই পড়ে নিন, কিংবা পিডিএফ নামিয়ে রাখুন।"
        />
      </p>
      <CvViewer src={cvUrl()} />
    </main>
  );
}
