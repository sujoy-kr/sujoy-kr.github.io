import { brandIconSymbols } from "@/lib/brand-icons";

/** Written to out/brand-icons.svg at build time, like robots.txt: a plain static file, no server needed. */
export const dynamic = "force-static";

export function GET() {
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg">${brandIconSymbols()}</svg>`,
    { headers: { "Content-Type": "image/svg+xml" } },
  );
}
