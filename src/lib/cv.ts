import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * The CV is one file: public/cv.pdf. Replace it and rebuild, and the viewer and
 * the download both follow. The content hash stops browsers showing a cached copy.
 * Server/build only.
 */
export function cvUrl(): string {
  const file = readFileSync(path.join(process.cwd(), "public", "cv.pdf"));
  return `/cv.pdf?v=${createHash("sha256").update(file).digest("hex").slice(0, 10)}`;
}
