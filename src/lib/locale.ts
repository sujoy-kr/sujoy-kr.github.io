export type Lang = "en" | "bn";

/** English lives at the root and Bangla under /bn/, with the same paths below it. */
export const langOf = (pathname: string): Lang => (/^\/bn(\/|$)/.test(pathname) ? "bn" : "en");

/** The path without its language prefix. */
export const basePath = (pathname: string) => pathname.replace(/^\/bn(?=\/|$)/, "") || "/";

/** The same page in `lang`. Anything that is not a page of this site is left alone. */
export const localPath = (path: string, lang: Lang) =>
  lang === "bn" && path.startsWith("/") && langOf(path) === "en" ? `/bn${path}` : path;
