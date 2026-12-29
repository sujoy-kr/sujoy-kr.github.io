import type { Lang } from "@/lib/locale";
import type { ReactNode } from "react";
import { BrandBadge } from "@/components/BrandBadge";
import Link from "@/components/Link";
import { Thumb } from "@/components/Thumb";
import { Tx } from "@/components/Tx";
import { bnNum } from "@/data/labels";
import { projects } from "@/data/projects";

const scraper = projects.find((p) => p.slug === "bdjobs-scraper")!;

/** Developer posts left after removing repeats, old listings and wrong matches. */
const TOTAL = 164;

/** Logo, name and how many of them name it. */
const skills: [string, string, number][] = [
  ["SQL", "SQL (any)", 89],
  ["Git", "Git / GitHub", 82],
  ["JavaScript", "JavaScript", 63],
  ["React", "React / Next.js", 63],
  ["TypeScript", "TypeScript", 53],
  ["Node.js", "Node.js", 51],
  ["Python", "Python", 46],
  ["Docker", "Docker", 42],
  ["PHP", "PHP / Laravel", 35],
  [".NET", ".NET / C#", 31],
  ["AWS", "AWS", 28],
  ["Java", "Java", 21],
];

const databases: [string, number][] = [
  ["MySQL", 42],
  ["PostgreSQL", 41],
  ["SQL Server", 26],
  ["MongoDB", 25],
  ["Redis", 21],
];

/** Posts naming the stack that accept 2 years or less, out of those that state experience. */
const doors: { logo: string; name: string; open: number; of: number }[] = [
  { logo: "Python", name: "Python", open: 23, of: 43 },
  { logo: "Java", name: "Java", open: 11, of: 21 },
  { logo: "Node.js", name: "Node.js", open: 23, of: 46 },
  { logo: ".NET", name: ".NET / C#", open: 15, of: 31 },
  { logo: "React", name: "React / Next.js", open: 26, of: 59 },
  { logo: "PHP", name: "PHP / Laravel", open: 11, of: 31 },
];

/** Other tech roles on Job Lagbe: jobs, and the minimum years asked for most often. */
const roles: { en: string; bn: string; jobs: number; years: [string, string] }[] = [
  { en: "IT support", bn: "আইটি সাপোর্ট", jobs: 21, years: ["2", "২"] },
  { en: "Data analyst", bn: "ডেটা অ্যানালিস্ট", jobs: 7, years: ["2", "২"] },
  { en: "AI / ML engineer", bn: "এআই / এমএল ইঞ্জিনিয়ার", jobs: 20, years: ["3 or 5", "৩ বা ৫"] },
  { en: "QA / test engineer", bn: "কিউএ / টেস্ট ইঞ্জিনিয়ার", jobs: 12, years: ["5", "৫"] },
  { en: "Cybersecurity", bn: "সাইবার সিকিউরিটি", jobs: 23, years: ["5", "৫"] },
  { en: "DevOps / platform", bn: "ডেভঅপস / প্ল্যাটফর্ম", jobs: 14, years: ["5 or 7", "৫ বা ৭"] },
];

const experience: { en: string; bn: string; posts: number }[] = [
  { en: "0 to 1 year", bn: "০ থেকে ১ বছর", posts: 30 },
  { en: "2 to 3 years", bn: "২ থেকে ৩ বছর", posts: 69 },
  { en: "4 to 5 years", bn: "৪ থেকে ৫ বছর", posts: 37 },
  { en: "6 years or more", bn: "৬ বছর বা বেশি", posts: 5 },
  { en: "Not stated", bn: "লেখা নেই", posts: 23 },
];

const pay: { en: string; bn: string; typical: number; low: number; high: number; posts: number }[] = [
  { en: "0 to 1 year", bn: "০ থেকে ১ বছর", typical: 30, low: 10, high: 60, posts: 7 },
  { en: "2 to 3 years", bn: "২ থেকে ৩ বছর", typical: 39, low: 28, high: 225, posts: 14 },
  { en: "4 years or more", bn: "৪ বছর বা বেশি", typical: 160, low: 25, high: 253, posts: 5 },
];

/** Main stack and what its posts name most often beside it (Job Lagbe, all tech roles). */
const pairs: [string, string, string[]][] = [
  ["React", "React", ["TypeScript", "JavaScript", "Git"]],
  ["Node.js", "Node.js", ["Docker", "PostgreSQL", "TypeScript"]],
  ["Python", "Python", ["Docker", "Git", "PostgreSQL"]],
  [".NET", ".NET / C#", ["SQL Server", "Azure", "Git"]],
  ["PHP", "PHP", ["MySQL", "JavaScript", "Linux"]],
];

/** Scale of the pay chart, in thousands of BDT. */
const PAY_MAX = 260;

const Num = ({ n }: { n: number }) => <Tx en={n} bn={bnNum(n)} />;
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/** A technology with its logo in front. */
const Skill = ({ logo, children = logo }: { logo: string; children?: ReactNode }) => (
  <span className="skill">
    <BrandBadge name={logo} />
    {children}
  </span>
);

/** Thousands of BDT: 30K. */
const K = ({ n }: { n: number }) => (
  <>
    <Num n={n} />K
  </>
);

/** A table whose last column is drawn as a bar next to its number. */
function Bars({ caption, head, rows }: { caption: ReactNode; head: ReactNode; rows: { label: ReactNode; size: number; value: ReactNode }[] }) {
  const most = Math.max(...rows.map((r) => r.size));
  return (
    <table className="bars">
      <caption>{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">{head}</th>
          <th scope="col">
            <Tx en="Posts" bn="পোস্ট" />
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <th scope="row">{r.label}</th>
            <td>
              <span className="bar" style={{ width: `${(r.size / most) * 100}%` }} aria-hidden="true" />
              <span className="bar-value">{r.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Lead() {
  return (
    <p className="lead">
      <Tx
        en="Between 22 and 28 December 2026 I collected job posts from Bdjobs, Job Lagbe and the careers pages of tech companies in Bangladesh. After cleaning, 164 developer jobs were left. Here is what they ask for."
        bn="২০২৬ সালের ২২ থেকে ২৮ ডিসেম্বরের মধ্যে Bdjobs, Job Lagbe আর দেশের টেক কোম্পানিগুলোর ক্যারিয়ার পেজ থেকে চাকরির পোস্ট জোগাড় করেছি। ঝাড়াই-বাছাইয়ের পর টিকেছে ১৬৪টা ডেভেলপার চাকরি। সেগুলোতে কী চাওয়া হয়, তাই নিয়ে এই লেখা।"
      />
    </p>
  );
}

export default function DeveloperJobs({ lang }: { lang: Lang }) {
  return (
    <>
      <section>
        <h2>
          <Tx en="If you only read one part" bn="সময় কম থাকলে এটুকু পড়ুন" />
        </h2>
        <ul>
          <li>
            <Tx
              en="Learn SQL and Git whatever stack you choose. Each appears in about half of the posts."
              bn="যে স্ট্যাকই ধরুন, SQL আর Git শিখে রাখুন। দুটোই প্রায় অর্ধেক পোস্টে আছে।"
            />
          </li>
          <li>
            <Tx
              en="React is the most requested framework, and TypeScript usually comes with it."
              bn="ফ্রেমওয়ার্কের মধ্যে সবচেয়ে বেশি চাওয়া হয় React, আর তার সঙ্গে প্রায়ই থাকে TypeScript।"
            />
          </li>
          <li>
            <Tx
              en="Most posts want 2 to 3 years of experience. About 1 in 5 of those that state a number accept a year or less."
              bn="বেশির ভাগ পোস্ট চায় ২ থেকে ৩ বছরের অভিজ্ঞতা। যেগুলোতে সংখ্যা লেখা আছে, তার প্রতি ৫টায় প্রায় ১টা এক বছর বা তার কমেও রাজি।"
            />
          </li>
          <li>
            <Tx
              en="Don’t search only on Bdjobs. Just 4 of its 48 developer posts that state experience accept a year or less. On Job Lagbe, which also lists LinkedIn jobs, it was 22 of 85."
              bn="শুধু Bdjobs-এ খুঁজবেন না। সেখানে অভিজ্ঞতা লেখা ৪৮টা ডেভেলপার পোস্টের মাত্র ৪টা এক বছর বা তার কম চায়। Job Lagbe-তে LinkedIn-এর চাকরিও থাকে, সেখানে ৮৫টার মধ্যে ২২টা।"
            />
          </li>
        </ul>
      </section>

      <section>
        <h2>
          <Tx en="The skills employers name" bn="কোন স্কিল কতবার চাওয়া হয়েছে" />
        </h2>
        <Bars
          caption={
            <Tx
              en="Developer posts that mention each skill, out of 164. One post can mention several."
              bn="১৬৪টি ডেভেলপার পোস্টের কতটিতে কোন স্কিলের নাম আছে। এক পোস্টে একাধিক থাকতে পারে।"
            />
          }
          head={<Tx en="Skill" bn="স্কিল" />}
          rows={skills.map(([logo, name, posts]) => ({
            label: <Skill logo={logo}>{name}</Skill>,
            size: posts,
            value: (
              <>
                <Num n={posts} />{" "}
                <small>
                  (<Num n={Math.round((posts / TOTAL) * 100)} />
                  %)
                </small>
              </>
            ),
          }))}
        />
        <p>
          <Tx
            en="Pick one main stack and add what is usually asked beside it:"
            bn="একটা মূল স্ট্যাক বেছে নিন, তারপর তার সঙ্গে যা সাধারণত চাওয়া হয় সেগুলো যোগ করুন:"
          />
        </p>
        <table className="article-table">
          <thead>
            <tr>
              <th scope="col">
                <Tx en="Main stack" bn="মূল স্ট্যাক" />
              </th>
              <th scope="col">
                <Tx en="Often asked with it" bn="সঙ্গে যা বেশি চায়" />
              </th>
            </tr>
          </thead>
          <tbody>
            {pairs.map(([logo, name, others]) => (
              <tr key={name}>
                <th scope="row">
                  <Skill logo={logo}>{name}</Skill>
                </th>
                <td>
                  <span className="skills">
                    {others.map((other) => (
                      <Skill logo={other} key={other} />
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <Tx
            en="MySQL and PostgreSQL are level, so learn whichever your stack uses and the other will feel familiar:"
            bn="MySQL আর PostgreSQL প্রায় সমান সমান। আপনার স্ট্যাকে যেটা চলে সেটা শিখুন, অন্যটা পরে চেনাই লাগবে:"
          />
        </p>
        <ul className="skills skill-list">
          {databases.map(([name, posts]) => (
            <li key={name}>
              <Skill logo={name}>
                {name} <strong><Num n={posts} /></strong>
              </Skill>
            </li>
          ))}
        </ul>
        <p>
          <Tx
            en="A typical post lists about 10 technologies. Few juniors know them all, so apply when you have the main stack and a good part of the rest. About 1 in 7 posts also name an AI tool such as Claude, ChatGPT or Copilot."
            bn="একটা সাধারণ পোস্টে গড়পড়তা ১০টার মতো টেকনোলজির নাম থাকে। নতুনদের খুব কমজনই সব জানেন। তাই মূল স্ট্যাক আর বাকিগুলোর বেশ কিছুটা জানা থাকলে আবেদন করে দিন। প্রতি ৭টা পোস্টের প্রায় ১টায় Claude, ChatGPT বা Copilot-এর মতো এআই টুলের নামও আছে।"
          />
        </p>
      </section>

      <section>
        <h2>
          <Tx en="How much experience they want" bn="কত বছরের অভিজ্ঞতা চায়" />
        </h2>
        <Bars
          caption={<Tx en="Minimum experience in the 164 developer posts." bn="১৬৪টি ডেভেলপার পোস্টে চাওয়া ন্যূনতম অভিজ্ঞতা।" />}
          head={<Tx en="Experience" bn="অভিজ্ঞতা" />}
          rows={experience.map((e) => ({ label: <Tx en={e.en} bn={e.bn} />, size: e.posts, value: <Num n={e.posts} /> }))}
        />
        <p>
          <Tx
            en="Read the requirements before you skip a post because of its title. Of 34 posts with Senior, Lead or similar in the title and a stated number, 16 asked for 3 years or less."
            bn="পদের নাম দেখেই পোস্ট এড়িয়ে যাবেন না, আগে শর্তগুলো পড়ুন। নামে Senior, Lead বা এমন কিছু আছে আর অভিজ্ঞতার সংখ্যা লেখা, এমন ৩৪টা পোস্টের ১৬টাই চেয়েছে ৩ বছর বা তার কম।"
          />
        </p>
        <h3>
          <Tx en="Which stacks are most open to newer developers" bn="কোন স্ট্যাকে নতুনদের সুযোগ বেশি" />
        </h3>
        <Bars
          caption={
            <Tx
              en="Posts that accept 2 years or less, out of those naming the stack and stating experience. The groups are small, so a gap of a few points means little."
              bn="যেসব পোস্টে স্ট্যাকের নাম আর অভিজ্ঞতা দুটোই লেখা, তার কত ভাগ ২ বছর বা তার কমে রাজি। সংখ্যাগুলো ছোট, তাই অল্প তফাত ধরবেন না।"
            />
          }
          head={<Tx en="Stack" bn="স্ট্যাক" />}
          rows={doors.map((d) => ({
            label: <Skill logo={d.logo}>{d.name}</Skill>,
            size: d.open / d.of,
            value: (
              <>
                <Num n={Math.round((d.open / d.of) * 100)} />%{" "}
                <small>
                  (<Num n={d.open} />/<Num n={d.of} />)
                </small>
              </>
            ),
          }))}
        />
      </section>

      <section>
        <h2>
          <Tx en="Degree, CGPA and portfolio" bn="ডিগ্রি, সিজিপিএ আর পোর্টফোলিও" />
        </h2>
        <p>
          <Tx
            en="Your CGPA matters less than you may fear. Of 435 openings at the companies I checked, only 2 set a minimum, and neither was a developer job. The 54 current developer posts among them asked for:"
            bn="সিজিপিএ নিয়ে যতটা ভয়, ততটা কারণ দেখিনি। যে কোম্পানিগুলো দেখেছি, তাদের ৪৩৫টা চাকরির মাত্র ২টায় ন্যূনতম সিজিপিএ চাওয়া হয়েছে, আর তার একটাও ডেভেলপারের চাকরি না। এর মধ্যে চলতি ৫৪টা ডেভেলপার পোস্টে চাওয়া হয়েছে:"
          />
        </p>
        <ul>
          <li>
            <Tx en="problem solving or data structures in 23" bn="২৩টায় প্রবলেম সলভিং বা ডেটা স্ট্রাকচার" />
          </li>
          <li>
            <Tx en="a CS or related degree, as a requirement, in 19" bn="১৯টায় সিএস বা কাছাকাছি ডিগ্রি, বাধ্যতামূলক" />
          </li>
          <li>
            <Tx en="a portfolio, GitHub profile or open-source work in 13" bn="১৩টায় পোর্টফোলিও, GitHub প্রোফাইল বা ওপেন সোর্স কাজ" />
          </li>
        </ul>
      </section>

      <section>
        <h2>
          <Tx en="What kind of work it is" bn="কাজের ধরন" />
        </h2>
        <p>
          <Tx
            en="Going by job titles, 38 posts are full-stack, 17 mobile, 16 front-end and 12 back-end. The other 81 use a general title such as Software Engineer. If you know only the front end, some back-end skill opens many more posts to you."
            bn="পদের নাম ধরলে ৩৮টা পোস্ট ফুল-স্ট্যাক, ১৭টা মোবাইল, ১৬টা ফ্রন্ট-এন্ড আর ১২টা ব্যাক-এন্ড। বাকি ৮১টায় Software Engineer-এর মতো সাধারণ নাম। শুধু ফ্রন্ট-এন্ড জানলে কিছুটা ব্যাক-এন্ড শিখে নিন, আবেদন করার মতো পোস্ট অনেক বেড়ে যাবে।"
          />
        </p>
        <p>
          <Tx
            en="Remote work is rare. On Bdjobs, 42 of 51 developer posts were office jobs and 2 were from home. In the company list, 4 of 54 were remote and 9 hybrid."
            bn="রিমোট কাজ কম। Bdjobs-এর ৫১টা ডেভেলপার পোস্টের ৪২টাই অফিসে, বাসা থেকে মাত্র ২টা। কোম্পানির তালিকার ৫৪টার ৪টা রিমোট আর ৯টা হাইব্রিড।"
          />
        </p>
        <h3>
          <Tx en="Tech jobs beyond development" bn="ডেভেলপমেন্টের বাইরের টেক চাকরি" />
        </h3>
        <table className="article-table">
          <caption>
            <Tx
              en="Selected roles on Job Lagbe, with the minimum experience asked for most often."
              bn="Job Lagbe-র বাছাই করা কিছু পদ, আর যে ন্যূনতম অভিজ্ঞতা সবচেয়ে বেশিবার চাওয়া হয়েছে।"
            />
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <Tx en="Role" bn="পদ" />
              </th>
              <th scope="col">
                <Tx en="Jobs" bn="চাকরি" />
              </th>
              <th scope="col">
                <Tx en="Usual minimum" bn="সাধারণত চায়" />
              </th>
            </tr>
          </thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.en}>
                <th scope="row">
                  <Tx en={r.en} bn={r.bn} />
                </th>
                <td>
                  <Num n={r.jobs} />
                </td>
                <td>
                  <Tx en={`${r.years[0]} years`} bn={`${r.years[1]} বছর`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <Tx
            en="Networking was easier to enter: 13 of 27 network and NOC posts on Bdjobs accepted a year or less. The median pay was about 20K BDT."
            bn="নেটওয়ার্কিংয়ে ঢোকা তুলনামূলক সহজ। Bdjobs-এর ২৭টা নেটওয়ার্ক ও NOC পোস্টের ১৩টা এক বছর বা তার কম অভিজ্ঞতায় রাজি। মাঝামাঝি বেতন ২০K টাকার মতো।"
          />
        </p>
      </section>

      <section>
        <h2>
          <Tx en="What they pay" bn="বেতন কেমন" />
        </h2>
        <p>
          <Tx
            en="Only 27 of the 164 posts give a figure, so use this as a rough guide."
            bn="১৬৪টার মধ্যে মাত্র ২৭টায় বেতন লেখা। তাই এটাকে মোটামুটি একটা ধারণা হিসেবে নিন।"
          />
        </p>
        <table className="article-table">
          <caption>
            <Tx
              en="Monthly pay in BDT (30K = 30,000), using the middle of each advertised range. The bar runs from the lowest post to the highest and the dot is the median. One post with pay but no stated experience is left out."
              bn="মাসিক বেতন, টাকায় (৩০K = ৩০ হাজার)। প্রতিটি পোস্টে লেখা সীমার মাঝামাঝি ধরা হয়েছে। দাগটা সর্বনিম্ন থেকে সর্বোচ্চ পোস্ট পর্যন্ত, গোল চিহ্নটা মাঝামাঝি বেতন। একটি পোস্টে বেতন আছে কিন্তু অভিজ্ঞতা লেখা নেই, সেটি বাদ।"
            />
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <Tx en="Experience" bn="অভিজ্ঞতা" />
              </th>
              <th scope="col">
                <Tx en="Median" bn="মাঝামাঝি" />
              </th>
              <th scope="col">
                <Tx en="Lowest to highest" bn="সর্বনিম্ন থেকে সর্বোচ্চ" />
              </th>
              <th scope="col">
                <Tx en="Posts" bn="পোস্ট" />
              </th>
            </tr>
          </thead>
          <tbody>
            {pay.map((p) => (
              <tr key={p.en}>
                <th scope="row">
                  <Tx en={p.en} bn={p.bn} />
                </th>
                <td>
                  <strong>
                    <K n={p.typical} />
                  </strong>
                </td>
                <td>
                  <Tx en={`${p.low}K to ${p.high}K`} bn={`${bnNum(p.low)}K থেকে ${bnNum(p.high)}K`} />
                  <span className="range" aria-hidden="true">
                    <span style={{ left: `${(p.low / PAY_MAX) * 100}%`, right: `${100 - (p.high / PAY_MAX) * 100}%` }} />
                    <i style={{ left: `${(p.typical / PAY_MAX) * 100}%` }} />
                  </span>
                </td>
                <td>
                  <Num n={p.posts} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <Tx
            en="The company makes a big difference. For 2 years of experience, one full-stack post offered 25K to 30K BDT and Field Nation offered 80K to 120K."
            bn="কোম্পানিভেদে তফাত অনেক। ২ বছরের অভিজ্ঞতায় একটা ফুল-স্ট্যাক পোস্টে বেতন ২৫K থেকে ৩০K, আর Field Nation-এ ৮০K থেকে ১২০K টাকা।"
          />
        </p>
      </section>

      <section>
        <h2>
          <Tx en="How I would use this" bn="আমি হলে যা করতাম" />
        </h2>
        <ol>
          <li>
            <Tx
              en="Choose one main stack from the list and stay with it until you can build and deploy something."
              bn="তালিকা থেকে একটা মূল স্ট্যাক বেছে নিতাম, আর কিছু একটা বানিয়ে ডেপ্লয় করতে পারা পর্যন্ত সেটাতেই থাকতাম।"
            />
          </li>
          <li>
            <Tx
              en="Put SQL and Git in every project, then add TypeScript or Docker depending on the stack."
              bn="প্রতিটা প্রজেক্টে SQL আর Git রাখতাম, তারপর স্ট্যাক বুঝে TypeScript বা Docker যোগ করতাম।"
            />
          </li>
          <li>
            <Tx
              en="Practise problem solving alongside, since it is named more often than a degree is required."
              bn="পাশাপাশি প্রবলেম সলভিং চর্চা করতাম, কারণ ডিগ্রির শর্তের চেয়ে এটার কথাই বেশি পোস্টে আছে।"
            />
          </li>
          <li>
            <Tx
              en="Check how old a post is before applying. Of the 435 company openings, 282 had no deadline and 105 of those looked old."
              bn="আবেদনের আগে দেখে নিতাম পোস্টটা কত পুরোনো। কোম্পানিগুলোর ৪৩৫টা চাকরির ২৮২টায় শেষ তারিখ নেই, আর তার ১০৫টা দেখে পুরোনো মনে হয়েছে।"
            />
          </li>
        </ol>
      </section>

      <section>
        <h2>
          <Tx en="Where the data came from" bn="তথ্যগুলো কোথা থেকে" />
        </h2>
        <table className="article-table">
          <thead>
            <tr>
              <th scope="col">
                <Tx en="Source" bn="উৎস" />
              </th>
              <th scope="col">
                <Tx en="Date" bn="তারিখ" />
              </th>
              <th scope="col">
                <Tx en="What I read" bn="যা পড়েছি" />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Out href="https://bdjobs.com/">Bdjobs</Out>
              </th>
              <td>
                <Tx en="22 Dec 2026" bn="২২ ডিসেম্বর ২০২৬" />
              </td>
              <td>
                <Tx
                  en="2,775 posts: 298 from the IT/Telecom category, the rest from 42 keyword searches"
                  bn="২,৭৭৫টা পোস্ট: ২৯৮টা IT/Telecom ক্যাটাগরির, বাকিগুলো ৪২টা কিওয়ার্ড দিয়ে খুঁজে পাওয়া"
                />
              </td>
            </tr>
            <tr>
              <th scope="row">
                <Tx en="Company sites" bn="কোম্পানির সাইট" />
              </th>
              <td>
                <Tx en="28 Dec 2026" bn="২৮ ডিসেম্বর ২০২৬" />
              </td>
              <td>
                <Tx
                  en={
                    <>
                      All 242 entries in <Out href="https://github.com/MBSTUPC/tech-companies-in-bangladesh">this GitHub list</Out>. 162 had a careers
                      page I could read. 435 openings at 87 companies
                    </>
                  }
                  bn={
                    <>
                      <Out href="https://github.com/MBSTUPC/tech-companies-in-bangladesh">GitHub-এর এই তালিকার</Out> ২৪২টা নামের সবগুলো। পড়ার মতো ক্যারিয়ার
                      পেজ পেয়েছি ১৬২টার। ৮৭টা কোম্পানিতে ৪৩৫টা চাকরি
                    </>
                  }
                />
              </td>
            </tr>
            <tr>
              <th scope="row">
                <Out href="https://joblagbe.online/jobs">Job Lagbe</Out>
              </th>
              <td>
                <Tx en="28 Dec 2026" bn="২৮ ডিসেম্বর ২০২৬" />
              </td>
              <td>
                <Tx
                  en="All 475 listings on the site: 420 different jobs, 376 of them in tech"
                  bn="সাইটের ৪৭৫টা পোস্টের সবগুলো: আলাদা চাকরি ৪২০টা, তার ৩৭৬টা টেকের"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>
          <Tx en="How accurate is it?" bn="তথ্য কতটা নির্ভুল" />
        </h2>
        <p>
          <Tx
            en="Good enough to see which skills matter, too rough to argue over a few percent. I have no measured error rate. The weak spots I know of:"
            bn="কোন স্কিলের দাম বেশি, সেটা বোঝার জন্য যথেষ্ট। তবে দু-চার শতাংশের তফাত নিয়ে তর্ক করার মতো নিখুঁত না। ভুলের হার মেপে দেখিনি। যে দুর্বলতাগুলো জানি:"
          />
        </p>
        <ul>
          <li>
            <Tx
              en="Nearly every post was opened and read in full. The exceptions were 3 on Bdjobs, 6 on Job Lagbe and 40 from the company list."
              bn="প্রায় সব পোস্টই খুলে পুরোটা পড়া হয়েছে। বাদ পড়েছে Bdjobs-এর ৩টা, Job Lagbe-এর ৬টা আর কোম্পানির তালিকার ৪০টা।"
            />
          </li>
          <li>
            <Tx
              en="Skills were matched by keyword and roles were sorted by judgment, so some posts are misplaced. My Bdjobs script first counted garment-factory QA and sweater programmers as tech jobs. I took out the ones I found."
              bn="স্কিল মেলানো হয়েছে কিওয়ার্ড দিয়ে, আর পদ ভাগ করা হয়েছে বিচার করে, তাই কিছু পোস্ট ভুল ঘরে পড়েছে। আমার Bdjobs স্ক্রিপ্ট তো শুরুতে গার্মেন্টসের QA আর সোয়েটার প্রোগ্রামারকেও টেক চাকরি ভেবেছিল! যেগুলো চোখে পড়েছে, বাদ দিয়েছি।"
            />
          </li>
          <li>
            <Tx
              en="Job Lagbe copies posts from Bdjobs and LinkedIn. I merged the repeats I could match by link, or by company and title, but a few may be counted twice."
              bn="Job Lagbe পোস্ট নেয় Bdjobs আর LinkedIn থেকে। লিংক, অথবা কোম্পানি আর পদের নাম মিলিয়ে একই পোস্টগুলো এক করেছি। তবু দু-একটা দুবার গোনা হয়ে থাকতে পারে।"
            />
          </li>
          <li>
            <Tx
              en="19 company sites would not load, and jobs filled through referrals never show up in data like this."
              bn="১৯টা কোম্পানির সাইট খোলেনি। আর পরিচিতের মাধ্যমে যে চাকরিগুলো হয়, সেগুলো এমন তথ্যে কখনোই ধরা পড়ে না।"
            />
          </li>
          <li>
            <Tx
              en="This is one week at the end of a year, so it cannot show a trend."
              bn="এটা বছরের শেষের এক সপ্তাহের ছবি, এখান থেকে ট্রেন্ড বোঝা যাবে না।"
            />
          </li>
        </ul>
      </section>

      <section>
        <h2>
          <Tx en="How I did it" bn="কীভাবে করেছি" />
        </h2>
        <p>
          <Tx
            en={
              <>
                For Bdjobs I wrote a <Link href="/projects/bdjobs-scraper/">Python scraper</Link> that lists jobs through the same endpoints the website uses,
                opens each one and looks for technology names. It waits at least a second between requests and stops if the site refuses one.
              </>
            }
            bn={
              <>
                Bdjobs-এর জন্য একটা <Link href="/projects/bdjobs-scraper/">Python স্ক্র্যাপার</Link> লিখেছি। ওয়েবসাইট নিজে যেখান থেকে তথ্য আনে, এটাও সেখান থেকে চাকরির
                তালিকা নেয়, তারপর একটা একটা করে খুলে টেকনোলজির নাম খোঁজে। প্রতি অনুরোধের মাঝে অন্তত এক সেকেন্ড থামে, আর সাইট মানা করলে বন্ধ হয়ে যায়।
              </>
            }
          />
        </p>
        <figure>
          <Thumb
            className="article-cover"
            src={scraper.thumbnail}
            alt={
              lang === "bn"
                ? "Bdjobs-এ কোন স্ট্যাকে কয়টা ডেভেলপার চাকরি তার বার চার্ট, পাশে টার্মিনালে স্ক্র্যাপার চলছে"
                : "Bar chart of Bdjobs developer jobs by main stack beside a terminal running the scraper"
            }
            width={scraper.thumbnailWidth}
            height={scraper.thumbnailHeight}
            sizes="(min-width: 800px) 720px, 100vw"
          />
          <figcaption>
            <Tx
              en="The Bdjobs scraper and its first automatic count, before I cleaned the data by hand."
              bn="Bdjobs স্ক্র্যাপার আর তার প্রথম স্বয়ংক্রিয় হিসাব, হাতে ঝাড়াই-বাছাই করার আগের।"
            />
          </figcaption>
        </figure>
        <p>
          <Tx
            en="For the company list, scripts and an AI assistant went through each company’s site, its job board, and its Bdjobs and LinkedIn posts. The text of each readable post was saved, and a script checked that the totals added up. Job Lagbe worked the same way: collect every listing, then read the original post."
            bn="কোম্পানির তালিকার বেলায় স্ক্রিপ্ট আর একটা AI অ্যাসিস্ট্যান্ট দিয়ে প্রতিটা কোম্পানির সাইট, জব বোর্ড, আর Bdjobs ও LinkedIn-এর পোস্ট দেখা হয়েছে। যেসব পোস্ট পড়া গেছে, তার লেখা জমা রেখে স্ক্রিপ্ট দিয়ে মিলিয়ে দেখেছি হিসাব ঠিক আছে কি না। Job Lagbe-ও একইভাবে: আগে সব পোস্টের তালিকা, তারপর মূল পোস্ট পড়া।"
          />
        </p>
        <p>
          <Tx
            en="For this article I kept only software, web and mobile developer jobs from the three sets: 202 posts, after dropping 38 company listings that looked old and 7 Bdjobs posts that were not developer jobs. Merging repeats left 164. Unless I say otherwise, the numbers above come from those."
            bn="এই লেখার জন্য তিন জায়গা থেকে শুধু সফটওয়্যার, ওয়েব আর মোবাইল ডেভেলপারের চাকরি রেখেছি। পুরোনো মনে হওয়া ৩৮টা কোম্পানির পোস্ট আর ডেভেলপারের কাজ না এমন ৭টা Bdjobs পোস্ট বাদ দিয়ে ছিল ২০২টা। একই পোস্ট এক করার পর থাকল ১৬৪টা। আলাদা করে বলা না থাকলে ওপরের সব সংখ্যা এগুলোরই।"
          />
        </p>
      </section>
    </>
  );
}
