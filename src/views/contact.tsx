import { GradientBackdrop } from "@/components/GradientBackdrop";
import type { Metadata } from "next";
import { Arrow } from "@/components/Icons";
import { BrandBadge } from "@/components/BrandBadge";
import { DirectionalCard } from "@/components/DirectionalCard";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import type { Lang } from "@/lib/locale";
import { NAME, PROFILES, SITE_URL, breadcrumbs, pageMetadata, pageUrl } from "@/lib/seo";

export const metadata = (lang: Lang): Metadata => pageMetadata({
  lang,
  title: lang === "bn" ? "যোগাযোগ" : "Contact",
  description: lang === "bn" ? "ওয়েবসাইট, অ্যাপ বা চাকরির ব্যাপারে সুজয় কর্মকারের সঙ্গে যোগাযোগ করুন ইমেইল, GitHub বা LinkedIn-এ।" : `Get in touch with ${NAME} about a website, application or engineering role. Email, GitHub and LinkedIn.`,
  path: "/contact/",
  keywords: ["contact Sujoy Karmakar", "hire Sujoy Karmakar"],
});

export default function Contact({ lang }: { lang: Lang }) {
  return (
    <main id="main" className="wrap page detail">
      <GradientBackdrop />
      <JsonLd
        data={[
          {
            "@type": "ContactPage",
            url: pageUrl("/contact/", lang),
            inLanguage: lang,
            name: `Contact ${NAME}`,
            mainEntity: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
          breadcrumbs(lang, [
            { name: lang === "bn" ? "যোগাযোগ" : "Contact", path: "/contact/" },
          ]),
        ]}
      />
      <Headline
        en={["Great work starts", <>with <em>a conversation.</em></>]}
        bn={["ভালো কাজের শুরু", <em key="em">একটু আলাপ থেকে।</em>]}
      />
      <p className="lead">
        <Tx
          en="Have a business workflow to improve, a website to build, or a team I could be part of? I’d like to hear about it."
          bn="ব্যবসার কোনো কাজ সহজ করতে চান? ওয়েবসাইট বানাবেন? নাকি আপনার টিমে আমাকে নেওয়ার কথা ভাবছেন? জানান, শুনতে চাই।"
        />
      </p>
      <a className="contact-email" href="mailto:thesujoykr@gmail.com">
        thesujoykr@gmail.com <Arrow diagonal />
      </a>
      <div className="contact-details">
        <div>
          <h2>
            <Tx en="Based in" bn="থাকি" />
          </h2>
          <p>
            <Tx en="Bangladesh" bn="বাংলাদেশ" />
          </p>
        </div>
        <div>
          <h2>
            <Tx en="Elsewhere" bn="আরও যেখানে পাবেন" />
          </h2>
          <ul className="profile-list">
            {PROFILES.map((profile) => (
              <li key={profile.href}>
                <DirectionalCard
                  as="a"
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BrandBadge name={profile.label} />
                  {profile.label}
                </DirectionalCard>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>
            <Tx en="A helpful first message" bn="প্রথম মেসেজে যা লিখলে সুবিধা হয়" />
          </h2>
          <p>
            <Tx
              en="The problem, the people it’s for, and what you’d like to achieve."
              bn="সমস্যাটা কী, কাদের জন্য, আর আপনি কী চাইছেন।"
            />
          </p>
        </div>
      </div>
    </main>
  );
}
