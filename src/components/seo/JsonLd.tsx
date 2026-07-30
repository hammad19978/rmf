import { COMPANY } from "@/lib/constants";

export function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rmftravel.com";

  const organization = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: COMPANY.name,
    description: COMPANY.overview,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    slogan: COMPANY.tagline,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address,
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    areaServed: ["Pakistan", "International"],
    sameAs: [
      "https://facebook.com",
      "https://instagram.com",
      "https://linkedin.com",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
