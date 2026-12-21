import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/business";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.includes("Hot Knots")
    ? title
    : `${title} | Hot Knots Pretzels`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Hot Knots Pretzels",
      locale: "en_US",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Hot Knots Pretzels | Catering in Huntsville & Madison County",
    description:
      "Hand Tied. Real Butter. Drop-Off Boxes and On-Site Food Trailer catering for offices, events, and gatherings in Huntsville and Madison County.",
    path: "/",
  }),
};
