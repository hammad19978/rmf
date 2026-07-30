import type { Metadata } from "next";
import { COMPANY } from "./constants";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rmftravel.com";

export function createMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle =
    title === "Home"
      ? `${COMPANY.shortName} | ${COMPANY.tagline}`
      : `${title} | ${COMPANY.shortName}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "RMF Travel",
      "travel agency Islamabad",
      "Umrah packages Pakistan",
      "Hajj packages",
      "visa consultancy",
      "corporate travel Pakistan",
      "international tours",
    ],
    authors: [{ name: COMPANY.name }],
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}${path}`,
      siteName: COMPANY.shortName,
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    alternates: {
      canonical: `${siteUrl}${path}`,
    },
  };
}
