import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { Moon, Hotel, Bus, Users, FileCheck, Heart } from "lucide-react";

export const metadata = createMetadata({
  title: "Umrah & Hajj",
  description:
    "Premium Umrah and Hajj packages with visa processing, hotel reservations, transportation, and group arrangements. Trusted pilgrimage services from RMF Travel & Tours.",
  path: "/umrah-hajj",
});

const packages = [
  {
    title: "Economy Umrah",
    duration: "7 Days",
    features: ["3-star hotel near Haram", "Visa processing", "Group transport", "Ziyarat tours"],
  },
  {
    title: "Standard Umrah",
    duration: "10 Days",
    features: ["4-star hotel near Haram", "Visa & documentation", "Private transport", "Guided Ziyarat"],
    featured: true,
  },
  {
    title: "Premium Umrah",
    duration: "14 Days",
    features: ["5-star hotel near Haram", "VIP visa service", "Luxury transport", "Personal guide"],
  },
  {
    title: "Hajj Package",
    duration: "40 Days",
    features: ["Mina & Arafat camps", "Full Hajj guidance", "Medical support", "Group leader"],
  },
];

const inclusions = [
  { icon: FileCheck, label: "Visa Processing" },
  { icon: Hotel, label: "Hotel Reservations" },
  { icon: Bus, label: "Transportation" },
  { icon: Users, label: "Group Arrangements" },
  { icon: Heart, label: "Spiritual Guidance" },
  { icon: Moon, label: "Ziyarat Tours" },
];

export default function UmrahHajjPage() {
  return (
    <>
      <PageHero
        title="Umrah & Hajj Packages"
        subtitle="Sacred Journeys"
        description="Complete pilgrimage solutions with experienced Hajj & Umrah coordination."
        image="https://images.unsplash.com/photo-1591604129939-f1efa4d64a60?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Packages"
            title="Choose Your Pilgrimage Package"
            description="Carefully curated packages designed for comfort, convenience, and spiritual fulfillment."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <article
                key={pkg.title}
                className={`luxury-border relative flex flex-col rounded-sm bg-white p-6 shadow-sm ${
                  pkg.featured ? "ring-2 ring-gold" : ""
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-sm bg-gold px-3 py-1 text-xs font-bold text-navy uppercase">
                    Popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-navy">{pkg.title}</h3>
                <p className="mt-1 text-sm text-gold">{pkg.duration}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="text-sm text-gray-600">
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
                <Button href="/book" variant={pkg.featured ? "primary" : "outline"} size="sm" className="mt-6 w-full">
                  Inquire Now
                </Button>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="navy-gradient py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Inclusions"
            title="What's Included"
            description="Every package includes comprehensive services for a worry-free pilgrimage."
            light
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {inclusions.map((item) => (
              <div key={item.label} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-gold/20 text-gold">
                  <item.icon className="h-7 w-7" />
                </div>
                <p className="mt-3 text-sm font-medium text-white">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
