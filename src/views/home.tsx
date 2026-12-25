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
import { Arrow } from "@/components/Icons";
import { BrandBadge } from "@/components/BrandBadge";
import { DesignCard } from "@/components/DesignCard";
import { DirectionalCard } from "@/components/DirectionalCard";
import { CardLinks, ProjectCard } from "@/components/ProjectCard";
import { LocalTime } from "@/components/LocalTime";
import { RoleRotator } from "@/components/RoleRotator";
import { Headline } from "@/components/Headline";
import { Tech } from "@/components/Tech";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import { bnNum, groupLabels } from "@/data/labels";
import type { Lang } from "@/lib/locale";
import { NAME, NAMES, PORTRAIT, PROFILES, SITE_URL, abs, pageMetadata, pageUrl } from "@/lib/seo";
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
    bn: ["যে ওয়েবসাইট সহজে বোঝায়", "ব্যবসা, সার্ভিস বা ক্যাম্পেইনের জন্য ছিমছাম সাইট, ফোন থেকে বড় স্ক্রিন সবখানে ঠিকঠাক।"],
  },
  {
    en: ["Applications that organise", "Catalogues, admin tools and workflows that bring information together."],
    bn: ["যে অ্যাপ কাজ গুছিয়ে দেয়", "ক্যাটালগ, অ্যাডমিন টুল আর প্রতিদিনের কাজের সিস্টেম। ছড়িয়ে থাকা তথ্য চলে আসে এক জায়গায়।"],
  },
  {
    en: ["Engineering with intention", "Readable code, explicit system boundaries, and practical verification."],
    bn: ["ভেবেচিন্তে ইঞ্জিনিয়ারিং", "পড়ে বোঝা যায় এমন কোড, কোন অংশের কী কাজ তা পরিষ্কার, আর হাতেকলমে যাচাই।"],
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
          primaryImageOfPage: abs("/images/profile/portrait.webp"),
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
            <Tx en="Open to projects & opportunities" bn="নতুন কাজ ও সুযোগের খোঁজে আছি" />
            <LocalTime />
          </p>
          <Headline
            topic={{ en: "Sujoy Karmakar, full-stack developer", bn: "সুজয় কর্মকার, ফুল-স্ট্যাক ডেভেলপার" }}
            en={["Good ideas.", "Thoughtful code.", <em key="em">Useful things.</em>]}
            bn={["ভাবি মন দিয়ে।", "কোড লিখি যত্নে।", <em key="em">বানাই কাজের জিনিস।</em>]}
          />
          <RoleRotator />
          <p className="hero-lead">
            <Tx
              en="I’m Sujoy Karmakar, a full-stack developer turning business problems into websites and applications people can actually use."
              bn="আমি সুজয় কর্মকার (Sujoy Karmakar), ফুল-স্ট্যাক ডেভেলপার। ব্যবসার ঝামেলা মেটাতে এমন ওয়েবসাইট আর অ্যাপ বানাই, যা মানুষ সত্যিই ব্যবহার করতে পারে।"
            />
          </p>
          <div className="actions">
            <DirectionalCard as="link" fill="full" className="button primary" href="/projects/">
              <Tx en="Explore my work" bn="আমার কাজ দেখুন" />
              <Arrow />
            </DirectionalCard>
            <a className="button" href="mailto:thesujoykr@gmail.com">
              <Tx en="Email me" bn="ইমেইল করুন" />
            </a>
            <Link className="text-link" href="/about/">
              <Tx en="About me" bn="আমার পরিচয়" />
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
            <Tx en="Selected work" bn="বাছাই করা কিছু কাজ" />
          </h2>
          <Link className="text-link" href="/projects/">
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
              <ul className="tags">
                {p.displayTechnologies.slice(0, 5).map((t) => (
                  <li key={t}>
                    <Tech name={t} />
                  </li>
                ))}
              </ul>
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
            <Tx en="How I can help" bn="আপনার জন্য যা করতে পারি" />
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
            <Tx en="Tools I work with" bn="যা দিয়ে কাজ করি" />
          </h2>
          <Link className="text-link" href="/about/">
            <Tx en="Full stack" bn="পুরো তালিকা" />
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
        <div className="home-about">
          <div>
            <h2>
              <Tx
                en={<>A developer who cares about <em>the whole picture.</em></>}
                bn={<>শুধু কোড নয়, <em>পুরো ব্যাপারটা</em> নিয়ে ভাবি।</>}
              />
            </h2>
            <p>
              <Tx
                en="From the interface to the database and the server it runs on, I enjoy connecting the pieces so they work well together. I’m open to freelance projects and engineering roles."
                bn="স্ক্রিনের ইন্টারফেস, পেছনের ডেটাবেস, এমনকি যে সার্ভারে সব চলে, সবগুলো ঠিকঠাক জোড়া লাগাতে আমার ভালো লাগে। ফ্রিল্যান্স প্রজেক্ট হোক বা ইঞ্জিনিয়ারিংয়ের চাকরি, দুটোতেই আগ্রহী।"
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
            <Tx en="Design work" bn="ডিজাইনের কাজ" />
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
            bn={<>মাথায় কোনো আইডিয়া আছে? <em>চলুন, কথা বলি।</em></>}
          />
        </h2>
        <div className="actions">
          <a className="button primary" href="mailto:thesujoykr@gmail.com">
            <Tx en="Send an email" bn="ইমেইল পাঠান" />
            <Arrow />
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
