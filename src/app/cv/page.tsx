import type { Metadata } from "next";
import { CvViewer } from "@/components/CvViewer";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { cvUrl } from "@/lib/cv";
import { NAME, SITE_URL, abs, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "CV",
  description: `View or download the CV of ${NAME}, a full-stack developer from Bangladesh: work experience, technical skills, education and selected projects.`,
  path: "/cv/",
  type: "profile",
  keywords: ["Sujoy Karmakar CV", "Sujoy Karmakar resume", "full-stack developer CV Bangladesh"],
});

export default function Cv() {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "ProfilePage",
            url: abs("/cv/"),
            name: `CV of ${NAME}`,
            mainEntity: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "About", path: "/about/" },
            { name: "CV", path: "/cv/" },
          ]),
        ]}
      />
      <Headline
        en={[<>My <em>CV.</em></>]}
        bn={[<>আমার <em>সিভি।</em></>]}
      />
      <p className="lead">
        <Tx
          en="My work experience, technical skills, education and selected projects. Read it here or download the PDF."
          bn="আমার কাজের অভিজ্ঞতা, টেকনিক্যাল দক্ষতা, পড়াশোনা আর কিছু প্রজেক্ট। এখানেই পড়ুন, অথবা পিডিএফ নামিয়ে নিন।"
        />
      </p>
      <CvViewer src={cvUrl()} />
    </main>
  );
}
