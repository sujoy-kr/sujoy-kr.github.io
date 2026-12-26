import type { Metadata, Viewport } from "next";
import { Inter, Newsreader, Noto_Sans_Bengali } from "next/font/google";
import Link from "@/components/Link";
import { Alive } from "@/components/Alive";
import { EasterEggs } from "@/components/EasterEggs";
import { Html } from "@/components/Html";
import { Header } from "@/components/Header";
import { Arrow, WhatsApp } from "@/components/Icons";
import { Tx } from "@/components/Tx";
import { JsonLd } from "@/components/JsonLd";
import { NAME, PORTRAIT, SITE_URL, PROFILES, person, WHATSAPP } from "@/lib/seo";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});
const bangla = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-bangla",
  display: "swap",
  preload: false,
});

const DESCRIPTION =
  "Sujoy Karmakar is a full-stack developer from Bangladesh. Explore his websites, web applications, Android apps, backend systems and UI designs.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sujoy Karmakar — Full-stack Developer from Bangladesh",
    template: "%s — Sujoy Karmakar",
  },
  description: DESCRIPTION,
  applicationName: NAME,
  keywords: [
    "Sujoy Karmakar",
    "Sujoy Kr",
    "sujoy-kr",
    "Sujoy Karmakar portfolio",
    "full-stack developer Bangladesh",
    "Next.js developer",
    "Android developer",
    "web developer portfolio",
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  category: "technology",
  publisher: NAME,
  // Google Search Console ownership; removing it un-verifies the property.
  verification: { google: "h4q3cQpUEHjatHKZUjsgP6zX8b_LNjy125lrosaZ8QU" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sujoy Karmakar — Full-stack Developer & Designer",
    description: DESCRIPTION,
    url: "/",
    siteName: NAME,
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [{ url: PORTRAIT.src, width: PORTRAIT.width, height: PORTRAIT.height, alt: NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujoy Karmakar — Full-stack Developer & Designer",
    description: DESCRIPTION,
    images: [PORTRAIT.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/** Sets the theme before first paint, and forwards old ?lang=bn links to the Bangla page. */
const init = `(function(){var d=document.documentElement,p=location.pathname,t;try{t=localStorage.getItem("portfolio-theme")}catch(e){}d.dataset.theme=t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var m=/[?&]theme=(light|dark)/.exec(location.search);if(m)d.dataset.theme=m[1];if(/[?&]lang=bn/.test(location.search)&&!/^\\/bn(\\/|$)/.test(p))location.replace("/bn"+p)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Html className={`${sans.variable} ${serif.variable} ${bangla.variable}`}>
      <head>
        {/* Here, not in `viewport`, which Next writes anew on every page: ThemeToggle keeps these at the theme in use. */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#dbe8df" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#131615" />
        <script dangerouslySetInnerHTML={{ __html: init }} />
        <JsonLd
          data={[
            person,
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: `${NAME} — Portfolio`,
              alternateName: NAME,
              inLanguage: ["en", "bn"],
              publisher: { "@id": `${SITE_URL}/#person` },
              about: { "@id": `${SITE_URL}/#person` },
            },
          ]}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          <Tx en="Skip to content" bn="মূল অংশে যান" />
        </a>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <EasterEggs />
        <Alive />
        {children}
        <footer className="footer">
          <div className="wrap footer-inner">
            <div className="footer-cta">
              <Link href="/contact/" className="footer-title">
                <Tx en="Let’s make it work." bn="চলুন, একসঙ্গে কিছু বানাই" />
                <Arrow diagonal />
              </Link>
              <div className="footer-reach">
                <a className="footer-mail" href="mailto:thesujoykr@gmail.com">
                  thesujoykr@gmail.com
                </a>
                <a className="footer-mail" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <WhatsApp />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="footer-bottom">
              <span title="Psst… try the Konami code, or type “hire”.">© {new Date().getFullYear()} Sujoy Karmakar</span>
              <div>
                <Link href="/cv/">
                  <Tx en="CV" bn="সিভি" />
                </Link>
                {PROFILES.filter(({ label }) => label === "GitHub" || label === "LinkedIn")
                  .map(({ label, href }) => (
                    <a key={label} href={href} target="_blank" rel="me noopener noreferrer">
                      {label}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </footer>
      </body>
    </Html>
  );
}
