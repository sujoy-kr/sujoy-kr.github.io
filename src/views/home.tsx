import { Thumb } from "@/components/Thumb";
import { PortraitBackdrop } from "@/components/PortraitBackdrop";
import Link from "@/components/Link";
import { projects } from "@/data/projects";
import { designs } from "@/data/designs";
import { education, experience, stack } from "@/data/profile";

const bySlug = (slugs: string[]) => slugs.flatMap((slug) => projects.filter((p) => p.slug === slug));
const spotlight = bySlug(["gsg", "medikart"]);
const homeDesigns = ["web-dashboard-ui-design", "agency-website-landing-page-design", "interior-design-website-landing-page"].flatMap(
  (slug) => designs.filter((d) => d.slug === slug),
);
const homeProjects = bySlug(["safoyana", "talentrack-ai-powered-recruitment-platform", "nextset"]);
const marqueeTech = Array.from(new Set(stack.flatMap((group) => group.items)));
import { Arrow, WhatsApp } from "@/components/Icons";
import { ArticleCard } from "@/components/ArticleCard";
import { ContributionRows } from "@/components/ContributionRows";
import { BrandBadge } from "@/components/BrandBadge";
import { DesignCard } from "@/components/DesignCard";
import { DirectionalCard } from "@/components/DirectionalCard";
import { CardLinks, ProjectCard } from "@/components/ProjectCard";
import { LocalTime } from "@/components/LocalTime";
import { RoleRotator } from "@/components/RoleRotator";
import { Headline } from "@/components/Headline";
import { Tech, TechTags } from "@/components/Tech";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/data/articles";
import { bnNum, groupLabels } from "@/data/labels";
import type { Lang } from "@/lib/locale";
import { NAME, NAMES, PORTRAIT, PROFILES, SITE_URL, WHATSAPP, pageMetadata, pageUrl, portraitImage } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title:
      lang === "bn"
        ? "সুজয় কর্মকার (Sujoy Karmakar) — ফুল-স্ট্যাক ডেভেলপার"
        : "Sujoy Karmakar — Full-stack Developer from Bangladesh",
    description:
      lang === "bn"
        ? "সুজয় কর্মকার বাংলাদেশের একজন ফুল-স্ট্যাক ডেভেলপার। দেখুন তাঁর বানানো ওয়েবসাইট, ওয়েব অ্যাপ, অ্যান্ড্রয়েড অ্যাপ, ব্যাকএন্ড সিস্টেম আর ইউআই ডিজাইন।"
        : "Sujoy Karmakar is a full-stack developer from Bangladesh. Explore his websites, web applications, Android apps, backend systems and UI designs.",
    path: "/",
    image: { ...PORTRAIT, alt: NAMES[lang] },
    keywords: ["Sujoy Karmakar", "সুজয় কর্মকার", "Sujoy Karmakar portfolio", "full-stack developer Bangladesh"],
  });

const services = [
  {
    en: ["Websites that communicate", "Clear, responsive sites for businesses, services and campaigns."],
    bn: ["ব্যবসার নিজের ঠিকানা", "ফেসবুক পেজ তো আছেই, এবার হোক নিজের একটা ওয়েবসাইট। ক্রেতা ফোন হাতে নিয়েই বুঝে যাবেন আপনি কী করেন, আর কেন আপনার কাছেই আসবেন।"],
  },
  {
    en: ["Applications that organise", "Catalogues, admin tools and workflows that bring information together."],
    bn: ["খাতা-কলম থেকে ছুটি", "অর্ডার মেসেঞ্জারে, স্টক খাতায়, হিসাব এক্সেলে? সবকিছু এক জায়গায় আনার মতো অ্যাপ আর অ্যাডমিন প্যানেল বানিয়ে দিই।"],
  },
  {
    en: ["Engineering with intention", "Well-designed APIs and databases, automated tests and CI/CD deployment, so adding a feature later doesn’t mean starting over."],
    bn: ["পরে যেন ভুগতে না হয়", "গোছানো API ও ডেটাবেস, অটোমেটেড টেস্ট আর CI/CD-তে ডেপ্লয়। কাল নতুন ফিচার লাগলে যেন সব ভেঙে আবার শুরু করতে না হয়।"],
  },
];

export default function Home({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="backdrop-host">
      <PortraitBackdrop />
      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": `${pageUrl("/", lang)}#webpage`,
          url: pageUrl("/", lang),
          inLanguage: lang,
          name: `${NAME} — Full-stack Developer & Designer`,
          mainEntity: { "@id": `${SITE_URL}/#person` },
          isPartOf: { "@id": `${SITE_URL}/#website` },
          primaryImageOfPage: portraitImage,
          hasPart: homeProjects.map((p) => ({
            "@type": "CreativeWork",
            name: p.title,
            url: pageUrl(`/projects/${p.slug}/`, lang),
          })),
        }}
      />
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="availability">
            <i />
            <Tx en="Open to projects & opportunities" bn="নতুন কাজের জন্য তৈরি আছি" />
            <LocalTime />
          </p>
          <Headline
            topic={{ en: "Sujoy Karmakar, full-stack developer", bn: "সুজয় কর্মকার, ফুল-স্ট্যাক ডেভেলপার" }}
            en={["Good ideas.", "Thoughtful code.", <em key="em">Useful things.</em>]}
            bn={["ভাবি মন দিয়ে", "কোড লিখি যত্নে", <em key="em">বানাই কাজের জিনিস</em>]}
          />
          <RoleRotator />
          <p className="hero-lead">
            <Tx
              en="I turn business problems into websites and applications people can actually use."
              bn="আমি সুজয় কর্মকার (Sujoy Karmakar)। যে কাজ রোজ আপনার সময় খেয়ে নিচ্ছে, সেটা সহজ করতে ওয়েবসাইট আর অ্যাপ বানাই। এমন জিনিস, যা হাতে নিলেই বোঝা যায়।"
            />
          </p>
          <div className="actions">
            <DirectionalCard as="link" fill="full" className="button primary" href="/projects/">
              <Tx en="Explore my work" bn="কী কী বানিয়েছি" />
              <Arrow />
            </DirectionalCard>
            <a className="button" href="mailto:thesujoykr@gmail.com">
              <Tx en="Email me" bn="ইমেইল করুন" />
            </a>
            <Link className="text-link" href="/cv/">
              <Tx en="View my CV" bn="সিভি দেখুন" />
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap proof" aria-label="Skills">
        <div className="marquee">
          {[false, true].map((copy) => (
            <ul className="chips marquee-track" key={String(copy)} aria-hidden={copy || undefined}>
              {marqueeTech.map((t) => (
                <DirectionalCard as="li" key={t}>
                  <BrandBadge name={t} />
                  {t}
                </DirectionalCard>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="section wrap reveal">
        <div className="section-head">
          <h2>
            <Tx en="Selected work" bn="যে কাজগুলো আগে দেখাতে চাই" />
          </h2>
          <Link className="text-link" href="/projects/?all">
            <Tx en={`All ${projects.length} projects`} bn={`সব ${bnNum(projects.length)}টি প্রজেক্ট`} />
            <Arrow />
          </Link>
        </div>
        <div className="spotlight">
          {spotlight.map((p) => (
            <DirectionalCard className="spotlight-card" key={p.slug}>
              <div className="card-media">
                <Link href={`/projects/${p.slug}/`} className="card-image" aria-label={p.title}>
                  <Thumb
                    className="thumbnail-dim"
                    src={p.thumbnail}
                    alt={`${p.title} — ${p.imageAlt}`}
                    width={p.thumbnailWidth}
                    height={p.thumbnailHeight}
                    sizes="(min-width: 960px) 540px, 100vw"
                  />
                </Link>
                <CardLinks project={p} />
              </div>
              <div className="card-meta">
                <Tx en={p.group} bn={groupLabels[p.group] ?? p.group} />
              </div>
              <h3>
                <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
              </h3>
              <p>
                <Tx en={p.pitch} bn={p.bn.pitch} />
              </p>
              <TechTags names={p.cardTechnologies} />
            </DirectionalCard>
          ))}
        </div>
        <div className="grid">
          {homeProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>
            <Tx en="How I can help" bn="আপনার কোন কাজে লাগতে পারি" />
          </h2>
        </div>
        <div className="services">
          {services.map((s) => (
            <div key={s.en[0]}>
              <h3>
                <Tx en={s.en[0]} bn={s.bn[0]} />
              </h3>
              <p>
                <Tx en={s.en[1]} bn={s.bn[1]} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap reveal">
        <div className="section-head">
          <h2>
            <Tx en="Tools I work with" bn="আমার টুলবক্স" />
          </h2>
          <Link className="text-link" href="/about/">
            <Tx en="Full stack" bn="পুরো টুলবক্স" />
            <Arrow />
          </Link>
        </div>
        <div className="stack home-stack">
          {stack.map((group) => (
            <div key={group.title.en}>
              <h3>
                <Tx en={group.title.en} bn={group.title.bn} />
              </h3>
              <ul className="chips">
                {group.items.slice(0, 6).map((item) => (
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
        </div>
      </section>

      <section className="section wrap reveal">
        <div className="section-head">
          <h2>
            <Tx en="Open source" bn="ওপেন সোর্সে আমার কাজ" />
          </h2>
          <Link className="text-link" href="/open-source/">
            <Tx en="More about this work" bn="বিস্তারিত দেখুন" />
            <Arrow />
          </Link>
        </div>
        <div className="timeline home-timeline">
          <ContributionRows />
        </div>
      </section>

      <section className="section wrap reveal">
        <div className="section-head">
          <h2>
            <Tx en="Latest article" bn="নতুন লেখা" />
          </h2>
          <Link className="text-link" href="/articles/">
            <Tx en="All articles" bn="সব লেখা" />
            <Arrow />
          </Link>
        </div>
        <ArticleCard article={articles[0]} lang={lang} heading="h3" />
      </section>

      <section className="section wrap reveal">
        <div className="home-about">
          <div>
            <h2>
              <Tx
                en={<>A developer who cares about <em>the whole picture.</em></>}
                bn={<>কোড তো লাগবেই, <em>তার আগে বোঝা চাই মানুষটাকে।</em></>}
              />
            </h2>
            <p>
              <Tx
                en="From the interface to the database and the server it runs on, I enjoy connecting the pieces so they work well together. I’m open to freelance projects and engineering roles."
                bn="দোকানদার কীভাবে অর্ডার নেন, ক্রেতা কোথায় এসে আটকে যান, এসব না বুঝে বানানো সফটওয়্যার পড়েই থাকে। তাই আগে শুনি, তারপর বানাই। স্ক্রিনের বোতাম থেকে পেছনের সার্ভার পর্যন্ত পুরোটাই নিজে সামলাতে পারি।"
              />
            </p>
            <p className="home-edu">
              {education[0].short} · <Tx en={education[0].detail.en} bn={education[0].detail.bn} />
            </p>
            <Link className="text-link" href="/about/">
              <Tx en="More about me" bn="আমার সম্পর্কে আরও জানুন" />
              <Arrow />
            </Link>
          </div>
          <div className="timeline home-timeline">
            {experience.slice(0, 3).map((e) => (
              <div className="timeline-row" key={e.org}>
                <p className="timeline-when">
                  <Tx en={e.when.en} bn={e.when.bn} />
                </p>
                <div>
                  <h3>
                    {e.org} <span>· <Tx en={e.role.en} bn={e.role.bn} /></span>
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap reveal">
        <div className="section-head">
          <h2>
            <Tx en="Design work" bn="কোডের আগে আঁকাআঁকি" />
          </h2>
          <Link className="text-link" href="/design/">
            <Tx en={`All ${designs.length} designs`} bn={`সব ${bnNum(designs.length)}টি ডিজাইন`} />
            <Arrow />
          </Link>
        </div>
        <div className="grid">
          {homeDesigns.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </section>

      <section className="wrap cta-band reveal">
        <h2>
          <Tx
            en={<>Have a project in mind? <em>Let’s talk.</em></>}
            bn={<>আইডিয়াটা অনেক দিন ধরে মাথায় ঘুরছে? <em>চলুন, এবার বানিয়ে ফেলি।</em></>}
          />
        </h2>
        <div className="actions">
          <a className="button primary" href="mailto:thesujoykr@gmail.com">
            <Tx en="Send an email" bn="ইমেইলে জানান" />
            <Arrow />
          </a>
          <a className="button" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <WhatsApp />
            WhatsApp
          </a>
          {PROFILES.filter((pr) => ["GitHub", "LinkedIn"].includes(pr.label)).map((pr) => (
            <a className="button" key={pr.href} href={pr.href} target="_blank" rel="noopener noreferrer">
              {pr.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
