import Image from "next/image";
import { NAME, PORTRAIT } from "@/lib/seo";

/**
 * Portrait pinned to the top-right of its `.backdrop-host` parent.
 * CSS fades it into the page background at the bottom and on the text side.
 * It has real alt text so search engines can use it as the page's thumbnail.
 */
export function PortraitBackdrop() {
  return (
    <div className="portrait-backdrop">
      <Image
        className="portrait-backdrop-img"
        src={PORTRAIT.src}
        width={PORTRAIT.width}
        height={PORTRAIT.height}
        alt={`Portrait of ${NAME}`}
        priority
        sizes="100vw"
      />
    </div>
  );
}
