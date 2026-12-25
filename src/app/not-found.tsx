import type { Metadata } from "next";
import Link from "@/components/Link";
import { Headline } from "@/components/Headline";
import { Tx } from "@/components/Tx";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved. Browse Sujoy Karmakar’s projects, designs and contact details instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" data-not-found className="wrap page">
      <Headline
        en={["This page wandered off."]}
        bn={["পেজটা খুঁজে পাওয়া গেল না।"]}
      />
      <p className="lead">
        <Tx
          en="There’s plenty of work to explore back in the collection."
          bn="তবে দেখার মতো আরও অনেক কাজ আছে।"
        />
      </p>
      <Link className="button primary" href="/projects/">
        <Tx en="Browse projects" bn="প্রজেক্টগুলো দেখুন" />
      </Link>
    </main>
  );
}
