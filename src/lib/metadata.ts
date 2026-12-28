import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Metadata for a public page. Every page gets its own canonical and share
 * card, so none of them inherits the homepage's address.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_NG",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
