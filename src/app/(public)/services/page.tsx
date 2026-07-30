import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Explore RMF Travel & Tours services: air ticketing, Umrah & Hajj packages, visa consultancy, corporate travel, hotel bookings, transport, and workforce solutions.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="What We Offer"
        description="End-to-end travel management solutions for individuals, families, and corporations."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
      />
      <ServicesGrid />
      <CTABanner />
    </>
  );
}
