import type { Lang } from "@/lib/locale";

type Text = Record<Lang, string>;
type Titled = { title: Text; text: Text };
export type Service = {
  slug: string;
  /** Plain name, used for links, breadcrumbs and structured data. */
  name: Text;
  /** Search title and description. */
  title: Text;
  description: Text;
  /** Page heading: a first part and an emphasised second part. */
  heading: Record<Lang, [string, string]>;
  lead: Text;
  summary: Text;
  includes: Record<Lang, string[]>;
  experience: Text;
  projects: string[];
  questions: Titled[];
};

/** Every claim here must be backed by projects.json or profile.ts. */
export const services: Service[] = [
  {
    slug: "business-website-development",
    name: { en: "Business websites", bn: "ব্যবসার ওয়েবসাইট" },
    title: { en: "Business Website Development", bn: "ব্যবসার ওয়েবসাইট তৈরি" },
    description: {
      en: "Business websites and landing pages by Sujoy Karmakar, a developer in Bangladesh: clear, multilingual when needed, and easy for your team to update.",
      bn: "সুজয় কর্মকার ব্যবসার ওয়েবসাইট ও ল্যান্ডিং পেজ বানান: পরিষ্কার, দরকারে একাধিক ভাষায়, আর আপনার টিম নিজেই আপডেট করতে পারে।",
    },
    heading: { en: ["Business websites", "that explain what you do."], bn: ["ব্যবসার ওয়েবসাইট,", "যা দেখেই সব বোঝা যায়।"] },
    lead: {
      en: "Company sites, catalogues and landing pages that tell visitors what you offer and how to reach you, on any screen.",
      bn: "কোম্পানির সাইট, ক্যাটালগ আর ল্যান্ডিং পেজ। আপনি কী দেন আর কীভাবে যোগাযোগ করতে হবে, ফোন হোক বা বড় স্ক্রিন, সহজেই বোঝা যায়।",
    },
    summary: {
      en: "Company sites, catalogues and landing pages, with an admin area when your team needs one.",
      bn: "কোম্পানির সাইট, ক্যাটালগ ও ল্যান্ডিং পেজ। টিমের দরকার হলে সঙ্গে অ্যাডমিন প্যানেল।",
    },
    includes: {
      en: [
        "Design and development, from the first layout to the live site",
        "Pages that work on phones, tablets and large screens",
        "An admin area for products, events or articles when you need to update them yourself",
        "More than one language, including English and Bangla",
        "Search basics from the start: titles, descriptions, sitemap and structured data",
      ],
      bn: [
        "প্রথম লেআউট থেকে চালু সাইট পর্যন্ত ডিজাইন ও ডেভেলপমেন্ট",
        "ফোন, ট্যাবলেট ও বড় স্ক্রিন, সবখানে ঠিকঠাক চলে এমন পেজ",
        "নিজেরা আপডেট করতে চাইলে পণ্য, ইভেন্ট বা আর্টিকেলের অ্যাডমিন প্যানেল",
        "একাধিক ভাষা, ইংরেজি ও বাংলাসহ",
        "শুরু থেকেই সার্চের দরকারি কাজ: টাইটেল, বর্ণনা, সাইটম্যাপ ও স্ট্রাকচার্ড ডেটা",
      ],
    },
    experience: {
      en: "For G.S. Garments Ltd. I built a catalogue in 12 languages with its own admin area and traffic reports. For the Lovebird Association of Bangladesh, a public site and a separate panel for its editors.",
      bn: "জি.এস. গার্মেন্টস লিমিটেডের জন্য বানিয়েছি ১২ ভাষার ক্যাটালগ, সঙ্গে অ্যাডমিন প্যানেল ও ট্রাফিক রিপোর্ট। Lovebird Association of Bangladesh-এর জন্য পাবলিক সাইট আর সম্পাদকদের আলাদা প্যানেল।",
    },
    projects: ["gsg", "lab", "regro-media"],
    questions: [
      {
        title: { en: "Can my team update the site?", bn: "আমার টিম কি নিজেরা সাইট আপডেট করতে পারবে?" },
        text: {
          en: "Yes. If your content changes often, I build an admin area for it, as I did for G.S. Garments’ products, events and fabrics.",
          bn: "হ্যাঁ। কনটেন্ট ঘন ঘন বদলালে তার জন্য অ্যাডমিন প্যানেল বানিয়ে দিই, যেমন জি.এস. গার্মেন্টসের পণ্য, ইভেন্ট ও ফেব্রিকের জন্য করেছি।",
        },
      },
      {
        title: { en: "Do you design the site too?", bn: "ডিজাইনও কি আপনিই করেন?" },
        text: {
          en: "Yes. I design interfaces as well as build them, and I can also work from a design you already have.",
          bn: "হ্যাঁ। ইন্টারফেস ডিজাইন আর ডেভেলপমেন্ট দুটোই করি। আপনার তৈরি ডিজাইন থাকলে সেটা ধরেও কাজ করতে পারি।",
        },
      },
      {
        title: { en: "Do you work with clients abroad?", bn: "দেশের বাইরের ক্লায়েন্টের সঙ্গে কাজ করেন?" },
        text: {
          en: "Yes. I’m based in Bangladesh and have worked with clients in the US, Spain, India, Pakistan, Mexico and Portugal.",
          bn: "হ্যাঁ। থাকি বাংলাদেশে, আর কাজ করেছি যুক্তরাষ্ট্র, স্পেন, ভারত, পাকিস্তান, মেক্সিকো ও পর্তুগালের ক্লায়েন্টদের সঙ্গে।",
        },
      },
    ],
  },
  {
    slug: "ecommerce-website-development",
    name: { en: "E-commerce websites", bn: "ই-কমার্স ওয়েবসাইট" },
    title: { en: "E-commerce Website Development", bn: "ই-কমার্স ওয়েবসাইট তৈরি" },
    description: {
      en: "E-commerce development by Sujoy Karmakar in Bangladesh: storefronts, order management and admin panels, shown through pharmacy, cosmetics and print shops.",
      bn: "সুজয় কর্মকারের ই-কমার্স ডেভেলপমেন্ট: অনলাইন দোকান, অর্ডার ম্যানেজমেন্ট ও অ্যাডমিন প্যানেল। দেখুন ফার্মেসি, কসমেটিকস ও প্রিন্ট শপের কাজ।",
    },
    heading: { en: ["E-commerce websites,", "from storefront to stockroom."], bn: ["ই-কমার্স ওয়েবসাইট,", "দোকান থেকে স্টক পর্যন্ত।"] },
    lead: {
      en: "The shop your customers see and the tools your staff use to run it, built as one system.",
      bn: "ক্রেতা যে দোকান দেখেন আর কর্মীরা যেভাবে সেটা চালান, দুটো মিলিয়ে একটাই সিস্টেম।",
    },
    summary: {
      en: "Online shops with the catalogue, orders and admin tools behind them.",
      bn: "অনলাইন দোকান, সঙ্গে পেছনের ক্যাটালগ, অর্ডার ও অ্যাডমিন টুল।",
    },
    includes: {
      en: [
        "A product catalogue with search, cart and customer accounts",
        "Order and inventory management for your staff",
        "Pricing rules calculated on the server, such as quantity discounts",
        "Caching and product pages that search engines can index",
        "Hosting setup with SSL, backups and automatic deployment",
      ],
      bn: [
        "সার্চ, কার্ট ও কাস্টমার অ্যাকাউন্টসহ পণ্যের ক্যাটালগ",
        "কর্মীদের জন্য অর্ডার ও ইনভেন্টরি ম্যানেজমেন্ট",
        "সার্ভারে হিসাব করা দামের নিয়ম, যেমন পরিমাণ অনুযায়ী ছাড়",
        "ক্যাশিং, আর সার্চ ইঞ্জিনে ইনডেক্স হওয়ার মতো প্রোডাক্ট পেজ",
        "SSL, ব্যাকআপ ও অটোমেটিক ডেপ্লয়মেন্টসহ হোস্টিং সেটআপ",
      ],
    },
    experience: {
      en: "At MediKart BD I built and deployed e-commerce sites, and the SEO work led to about 20,000 pages indexed on Google. Other shops I’ve built sell cosmetics and custom printing.",
      bn: "MediKart BD-তে ই-কমার্স সাইট বানিয়ে ডেপ্লয় করেছি, আর SEO-র কাজের ফলে Google-এ প্রায় ২০,০০০ পেজ ইনডেক্স হয়েছে। এ ছাড়া বানিয়েছি কসমেটিকস ও কাস্টম প্রিন্টের দোকান।",
    },
    projects: ["medikart", "dermacare", "safoyana"],
    questions: [
      {
        title: { en: "Can you handle unusual products or pricing?", bn: "পণ্য বা দামের হিসাব একটু আলাদা হলে?" },
        text: {
          en: "Yes. Safoyana Digital Print prices each order from the paper, quantity and specification, and the server works out every total.",
          bn: "সমস্যা নেই। Safoyana Digital Print-এ কাগজ, পরিমাণ ও স্পেসিফিকেশন ধরে প্রতিটি অর্ডারের দাম ঠিক হয়, আর মোট হিসাব করে সার্ভার।",
        },
      },
      {
        title: { en: "Will customers find my products on Google?", bn: "Google-এ কি আমার পণ্য খুঁজে পাওয়া যাবে?" },
        text: {
          en: "Nobody can promise rankings. I can make sure each product has a fast page that Google can read and index.",
          bn: "র‍্যাঙ্কিংয়ের নিশ্চয়তা কেউ দিতে পারে না। তবে প্রতিটি পণ্যের পেজ যেন দ্রুত খোলে আর Google পড়ে ইনডেক্স করতে পারে, সেটা আমি নিশ্চিত করি।",
        },
      },
      {
        title: { en: "Can you improve a shop I already have?", bn: "আগে থেকে চালু দোকান কি আরও ভালো করা যায়?" },
        text: {
          en: "Often, yes. Send me the address and what is getting in your way, and I’ll tell you what I would change first.",
          bn: "বেশির ভাগ সময় যায়। সাইটের ঠিকানা আর কোথায় আটকাচ্ছেন লিখে পাঠান, আগে কোনটা বদলানো দরকার জানিয়ে দেব।",
        },
      },
    ],
  },
  {
    slug: "nextjs-developer-bangladesh",
    name: { en: "Next.js web applications", bn: "Next.js ওয়েব অ্যাপ" },
    title: { en: "Next.js Developer in Bangladesh", bn: "বাংলাদেশে Next.js ডেভেলপার" },
    description: {
      en: "Sujoy Karmakar is a Next.js developer in Bangladesh building web applications with React, TypeScript, NestJS and PostgreSQL. See projects and get in touch.",
      bn: "সুজয় কর্মকার বাংলাদেশের একজন Next.js ডেভেলপার। React, TypeScript, NestJS ও PostgreSQL দিয়ে ওয়েব অ্যাপ বানান। কাজ দেখুন, যোগাযোগ করুন।",
    },
    heading: { en: ["A Next.js developer", "for the whole application."], bn: ["Next.js ডেভেলপার,", "পুরো অ্যাপটার জন্যই।"] },
    lead: {
      en: "I build web applications with Next.js and React, along with the API, database and server they depend on.",
      bn: "Next.js ও React দিয়ে ওয়েব অ্যাপ বানাই। সঙ্গে তার API, ডেটাবেস আর যে সার্ভারে চলে, সেটাও।",
    },
    summary: {
      en: "Web applications in Next.js and React, with the API, database and deployment.",
      bn: "Next.js ও React দিয়ে ওয়েব অ্যাপ, সঙ্গে API, ডেটাবেস ও ডেপ্লয়মেন্ট।",
    },
    includes: {
      en: [
        "Interfaces in Next.js, React and TypeScript",
        "APIs in NestJS, Express or FastAPI",
        "PostgreSQL or MongoDB databases, with roles and access checks",
        "Real-time features and local AI models where they help",
        "Deployment with Docker, Nginx and GitHub Actions",
      ],
      bn: [
        "Next.js, React ও TypeScript দিয়ে ইন্টারফেস",
        "NestJS, Express বা FastAPI দিয়ে API",
        "PostgreSQL বা MongoDB ডেটাবেস, সঙ্গে রোল ও অ্যাক্সেস যাচাই",
        "দরকার হলে রিয়েল-টাইম ফিচার ও লোকাল এআই মডেল",
        "Docker, Nginx ও GitHub Actions দিয়ে ডেপ্লয়মেন্ট",
      ],
    },
    experience: {
      en: "Safoyana pairs a Next.js storefront with a NestJS API. Notepad AI connects a Next.js editor to AI models running on the user’s own computer. This website is built with Next.js too.",
      bn: "Safoyana-তে Next.js স্টোরফ্রন্টের সঙ্গে আছে NestJS API। Notepad AI-তে Next.js এডিটর কাজ করে ব্যবহারকারীর নিজের কম্পিউটারে চলা এআই মডেলের সঙ্গে। এই ওয়েবসাইটও Next.js দিয়ে বানানো।",
    },
    projects: ["safoyana", "notepad-ai", "soundboard"],
    questions: [
      {
        title: { en: "Are you available for full-time roles?", bn: "ফুল-টাইম চাকরিতে আগ্রহী?" },
        text: {
          en: "Yes. I’m open to engineering roles as well as freelance projects. My CV is on this site.",
          bn: "হ্যাঁ। ফ্রিল্যান্স প্রজেক্টের পাশাপাশি ইঞ্জিনিয়ারিংয়ের চাকরিতেও আগ্রহী। আমার সিভি এই সাইটেই আছে।",
        },
      },
      {
        title: { en: "Can you join an existing project?", bn: "চলমান প্রজেক্টে যোগ দিতে পারবেন?" },
        text: {
          en: "Yes. I have worked in teams on live products, and I’m comfortable starting from code someone else wrote.",
          bn: "হ্যাঁ। টিমের সঙ্গে চালু প্রোডাক্টে কাজ করেছি, অন্যের লেখা কোড থেকে শুরু করতেও অসুবিধা নেই।",
        },
      },
      {
        title: { en: "Do you only work with Next.js?", bn: "শুধু Next.js-এই কাজ করেন?" },
        text: {
          en: "No. I also work with SvelteKit, PHP, ASP.NET Core and Android, and choose what suits the project.",
          bn: "না। SvelteKit, PHP, ASP.NET Core ও অ্যান্ড্রয়েডেও কাজ করি। প্রজেক্টে যেটা মানায়, সেটাই বেছে নিই।",
        },
      },
    ],
  },
];
