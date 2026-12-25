"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/lib/lang";
import { localPath } from "@/lib/locale";

/** `next/link` that stays in the visitor's language: write the English path. */
export default function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  return <NextLink href={localPath(href, useLang())} {...rest} />;
}
