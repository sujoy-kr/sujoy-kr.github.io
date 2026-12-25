export const stack = [
  {
    title: { en: "Frontend", bn: "ফ্রন্টএন্ড" },
    items: ["React", "Next.js", "Svelte", "TypeScript", "Tailwind CSS", "Bootstrap", "Vite", "Figma"],
  },
  {
    title: { en: "Backend & real-time", bn: "ব্যাকএন্ড ও রিয়েল-টাইম" },
    items: ["Node.js", "Express", "NestJS", "FastAPI", "PHP", "Python", "C#", "ASP.NET Core", "Socket.IO"],
  },
  {
    title: { en: "Databases & search", bn: "ডেটাবেস ও সার্চ" },
    items: ["PostgreSQL", "MongoDB", "MariaDB", "MySQL", "SQL Server", "SQLite", "Redis", "Elasticsearch", "Prisma", "Sequelize", "Mongoose", "Firebase"],
  },
  {
    title: { en: "Security & quality", bn: "নিরাপত্তা ও টেস্টিং" },
    items: ["JWT", "Passport.js", "Jest", "JUnit 5", "pytest", "Playwright", "Swagger"],
  },
  {
    title: { en: "Infrastructure", bn: "সার্ভার ও ডেপ্লয়" },
    items: ["Docker", "Nginx", "Let’s Encrypt", "RabbitMQ", "GitHub Actions", "PM2", "Prometheus", "Grafana", "Linux", "Vercel", "Vultr", "Heroku"],
  },
  {
    title: { en: "Beyond the browser", bn: "ব্রাউজারের বাইরে" },
    items: ["Puppeteer", "Cheerio", "Sharp", "Java", "Kotlin", "Android", "Gradle", "Jetpack Compose", "NumPy", "pandas", "scikit-learn", "Streamlit", "Ollama", "Gemini API"],
  },
];

export const experience = [
  {
    when: { en: "Oct 2024 – May 2026", bn: "অক্টোবর ২০২৪ – মে ২০২৬" },
    org: "MediKart BD",
    role: { en: "Backend developer", bn: "ব্যাকএন্ড ডেভেলপার" },
    note: {
      en: "Built and deployed SvelteKit and PostgreSQL e-commerce sites on a VPS with Nginx, SSL, automated backups, caching, CI/CD and web scraping. SEO work led to about 20,000 pages indexed on Google Search Console.",
      bn: "SvelteKit আর PostgreSQL দিয়ে ই-কমার্স সাইট বানিয়েছি, নিজেই VPS-এ চালু করেছি। Nginx, SSL, অটোমেটিক ব্যাকআপ, ক্যাশিং, CI/CD আর ওয়েব স্ক্র্যাপিংও সামলেছি। SEO-র কাজের ফলে Google Search Console-এ ইনডেক্স হয়েছে প্রায় ২০,০০০ পেজ।",
    },
  },
  {
    when: { en: "Mar 2024 – Jan 2025", bn: "মার্চ ২০২৪ – জানুয়ারি ২০২৫" },
    org: "ITooso",
    role: { en: "Full-stack developer", bn: "ফুল-স্ট্যাক ডেভেলপার" },
    note: {
      en: "Built member management systems, article and event platforms and admin panels, with image hosting, payments and secure authentication.",
      bn: "সদস্যদের হিসাব রাখার সিস্টেম, আর্টিকেল ও ইভেন্টের প্ল্যাটফর্ম আর অ্যাডমিন প্যানেল বানিয়েছি। ছবি রাখা, পেমেন্ট নেওয়া আর নিরাপদ লগইনের কাজও ছিল।",
    },
  },
  {
    when: { en: "Jan 2022 – Jul 2022", bn: "জানুয়ারি ২০২২ – জুলাই ২০২২" },
    org: "Angular Esports Ltd",
    role: { en: "Backend developer", bn: "ব্যাকএন্ড ডেভেলপার" },
    note: {
      en: "Built Node.js backends for esports tournaments and news, including a Map Veto app for Valorant, and mentored an intern developer.",
      bn: "ইস্পোর্টস টুর্নামেন্ট আর খবরের জন্য Node.js ব্যাকএন্ড বানিয়েছি। Valorant-এর Map Veto অ্যাপটাও এখানকার কাজ। একজন ইন্টার্ন ডেভেলপারকে হাতে ধরে কাজও শিখিয়েছি।",
    },
  },
  {
    when: { en: "Aug 2019 – Present", bn: "আগস্ট ২০১৯ – বর্তমান" },
    org: "Self-employed",
    role: { en: "Full-stack developer", bn: "ফুল-স্ট্যাক ডেভেলপার" },
    note: {
      en: "Worked with clients in the US, Spain, India, Pakistan, Mexico, Portugal and elsewhere to turn their ideas into working web applications.",
      bn: "যুক্তরাষ্ট্র, স্পেন, ভারত, পাকিস্তান, মেক্সিকো, পর্তুগালসহ নানা দেশের মানুষ আইডিয়া নিয়ে এসেছেন, সেগুলোকে চালু ওয়েব অ্যাপ বানিয়ে দিয়েছি।",
    },
  },
];

export const orgBn: Record<string, string> = { "Self-employed": "নিজস্ব উদ্যোগে" };

export const education = [
  {
    short: "EWU",
    logo: "/images/education/ewu.webp",
    org: { en: "East West University", bn: "ইস্ট ওয়েস্ট ইউনিভার্সিটি" },
    detail: { en: "BSc in Computer Science and Engineering", bn: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং-এ বিএসসি" },
  },
  {
    short: "GSC",
    logo: "/images/education/gsc.webp",
    org: { en: "Govt. Science College, Tejgaon, Dhaka", bn: "সরকারি বিজ্ঞান কলেজ, তেজগাঁও, ঢাকা" },
    detail: { en: "College", bn: "কলেজ" },
  },
  {
    short: "CIT",
    logo: "/images/education/cit.webp",
    org: { en: "Creative IT Institute", bn: "ক্রিয়েটিভ আইটি ইনস্টিটিউট" },
    detail: { en: "Certification in Responsive Web Design", bn: "রেসপন্সিভ ওয়েব ডিজাইনে সার্টিফিকেশন" },
  },
];
