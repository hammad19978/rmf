import { PageHero } from "@/components/sections/PageHero";
import { Destinations } from "@/components/sections/Destinations";
import { CTABanner } from "@/components/sections/CTABanner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Tours",
  description:
    "Domestic and international tour packages — Northern Pakistan, Europe, Asia, Middle East. Curated travel experiences from RMF Travel & Tours Islamabad.",
  path: "/tours",
});

const tourCategories = [
  {
    title: "Northern Pakistan",
    description: "Hunza, Skardu, Swat, and the breathtaking valleys of Gilgit-Baltistan.",
    regions: ["Hunza Valley", "Skardu", "Naran Kaghan", "Swat", "Fairy Meadows"],
  },
  {
    title: "Middle East",
    description: "Explore the rich culture and modern wonders of the Gulf region.",
    regions: ["Saudi Arabia", "UAE", "Qatar", "Oman", "Bahrain"],
  },
  {
    title: "Asia",
    description: "Vibrant cultures, stunning landscapes, and unforgettable experiences.",
    regions: ["Thailand", "Malaysia", "Singapore", "Cambodia", "Azerbaijan"],
  },
  {
    title: "Europe",
    description: "Historic cities, scenic landscapes, and world-class destinations.",
    regions: ["France", "Spain", "Portugal", "Switzerland", "Italy"],
  },
];

export default function ToursPage() {
  return (
    <>
      <PageHero
        title="Tours & Packages"
        subtitle="Explore The World"
        description="Curated domestic and international tour packages for every traveler."
        image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Tour Categories"
            title="Destinations For Every Explorer"
            description="From the majestic mountains of Northern Pakistan to the historic cities of Europe."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {tourCategories.map((category) => (
              <article
                key={category.title}
                className="luxury-border rounded-sm bg-white p-8 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-navy">{category.title}</h3>
                <p className="mt-2 text-gray-600">{category.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.regions.map((region) => (
                    <span
                      key={region}
                      className="rounded-sm bg-navy/5 px-3 py-1 text-sm text-navy"
                    >
                      {region}
                    </span>
                  ))}
                </div>
                <Button href="/book" variant="outline" size="sm" className="mt-6">
                  Request Custom Itinerary
                </Button>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <Destinations />
      <CTABanner />
    </>
  );
}
