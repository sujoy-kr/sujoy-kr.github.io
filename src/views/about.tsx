import type { Metadata } from "next";
import Link from "@/components/Link";
import { PortraitBackdrop } from "@/components/PortraitBackdrop";
import { Arrow } from "@/components/Icons";
import { BrandBadge } from "@/components/BrandBadge";
import { DirectionalCard } from "@/components/DirectionalCard";
import { Headline } from "@/components/Headline";
import { Tech } from "@/components/Tech";
import { Tx } from "@/components/Tx";
import { education, experience, orgBn, stack } from "@/data/profile";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/locale";
import { NAME, SITE_URL, breadcrumbs, pageMetadata, pageUrl, portraitImage } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "আমার কথা" : "About",
  description: lang === "bn" ? "সুজয় কর্মকার বাংলাদেশের একজন ফুল-স্ট্যাক ডেভেলপার। কাজের অভিজ্ঞতা, পড়াশোনা আর যেসব টেকনোলজিতে কাজ করেন। ফ্রিল্যান্স ও চাকরি, দুটোতেই আগ্রহী।" : `${NAME} is a full-stack developer based in Bangladesh, working across websites, applications and backend systems. Open to freelance work and engineering roles.`,
  path: "/about/",
  type: "profile",
  keywords: ["about Sujoy Karmakar", "Sujoy Karmakar developer", "Sujoy Karmakar Bangladesh"],
});

export default function About({ lang }: { lang: Lang }) {
  return (
    <div className="backdrop-host">
    <PortraitBackdrop />
    <main id="main" className="wrap page">
      <JsonLd
        data={[
          {
            "@type": "AboutPage",
            url: pageUrl("/about/", lang),
            inLanguage: lang,
            name: `About ${NAME}`,
            mainEntity: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
            primaryImageOfPage: portraitImage,
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "আমার কথা" : "About", path: "/about/" },
          ]),
        ]}
      />
      <div className="about-layout">
        <div>
          <Headline
            en={["Hi, I’m Sujoy.", <em key="em">I build things that make sense.</em>]}
            bn={["নমস্কার, আমি সুজয়।", <em key="em">যা বানাই, ভেবেচিন্তে বানাই।</em>]}
          />
          <p className="lead">
            <Tx
              en="A full-stack developer based in Bangladesh, working across websites, applications, and the systems that support them."
              bn="থাকি বাংলাদেশে, পেশায় ফুল-স্ট্যাক ডেভেলপার। ওয়েবসাইট, অ্যাপ আর সেগুলোর পেছনের সিস্টেম নিয়েই আমার কাজ।"
            />
          </p>
          <p>
            <Tx
              en="My work ranges from business catalogues and ordering tools to Android applications and research interfaces. I enjoy connecting a clear interface with the logic, data and decisions underneath it."
              bn="ব্যবসার ক্যাটালগ বা অর্ডার নেওয়ার টুল যেমন বানিয়েছি, তেমনি বানিয়েছি অ্যান্ড্রয়েড অ্যাপ আর গবেষণার ইন্টারফেস। সামনে একটা সহজ স্ক্রিন, আর তার সঙ্গে পেছনের লজিক, ডেটা ও সিদ্ধান্তগুলো ঠিকমতো জুড়ে দেওয়া, কাজটা আমার বেশ লাগে।"
            />
          </p>
          <p>
            <Tx
              en="I’m open to freelance collaborations and engineering roles: opportunities to understand a problem, work with a team, and turn an idea into useful software."
              bn="ফ্রিল্যান্স কাজ আর ইঞ্জিনিয়ারিংয়ের চাকরি, দুটোতেই আমি আগ্রহী। চাই এমন কাজ, যেখানে আগে সমস্যাটা ভালো করে বোঝা যায়, তারপর টিমের সঙ্গে মিলে একটা আইডিয়াকে কাজের সফটওয়্যার বানানো যায়।"
            />
          </p>
          <div className="about-actions">
            <Link className="button primary" href="/contact/">
              <Tx en="Start a conversation" bn="চলুন, কথা বলি" />
              <Arrow />
            </Link>
            <Link className="button" href="/cv/">
              <Tx en="View my CV" bn="সিভি দেখুন" />
            </Link>
          </div>
        </div>
      </div>
      <section className="stack">
        {stack.map((group) => (
          <div key={group.title.en}>
            <h2>
              <Tx en={group.title.en} bn={group.title.bn} />
            </h2>
            <ul className="chips">
              {group.items.map((item) => (
                <DirectionalCard as="li" key={item}>
                  <Tech name={item}>
                    <BrandBadge name={item} />
                    {item}
                  </Tech>
                </DirectionalCard>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="timeline">
        <h2>
          <Tx en="Experience" bn="অভিজ্ঞতা" />
        </h2>
        {experience.map((e) => (
          <div className="timeline-row" key={e.org}>
            <p className="timeline-when">
              <Tx en={e.when.en} bn={e.when.bn} />
            </p>
            <div>
              <h3>
                <Tx en={e.org} bn={orgBn[e.org] ?? e.org} /> <span>· <Tx en={e.role.en} bn={e.role.bn} /></span>
              </h3>
              <p>
                <Tx en={e.note.en} bn={e.note.bn} />
              </p>
            </div>
          </div>
        ))}
      </section>
      <section className="timeline">
        <h2>
          <Tx en="Education" bn="পড়াশোনা" />
        </h2>
        {education.map((e) => (
          <div className="timeline-row" key={e.org.en}>
            <p className="timeline-when">
              <Tx en={e.detail.en} bn={e.detail.bn} />
            </p>
            <div className="edu-name">
              <BrandBadge name={e.org.en} label={e.short} src={e.logo} />
              <h3>
                <Tx en={e.org.en} bn={e.org.bn} />
              </h3>
            </div>
          </div>
        ))}
      </section>
    </main>
    </div>
  );
}
