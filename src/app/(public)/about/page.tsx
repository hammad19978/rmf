import { PageHero } from "@/components/sections/PageHero";
import { LeadershipTeam } from "@/components/sections/LeadershipTeam";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { Target, Eye } from "lucide-react";

export const metadata = createMetadata({
  title: "About Us",
  description: `Learn about ${COMPANY.name} — our mission, vision, leadership team, and commitment to professional travel management in Islamabad, Pakistan.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Who We Are"
        description="Professionally structured travel management with international expertise."
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              subtitle="Company Overview"
              title={COMPANY.shortName}
              description={COMPANY.overview}
            />
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="luxury-border rounded-sm bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm bg-navy text-gold">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-navy">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{COMPANY.mission}</p>
            </div>
            <div className="luxury-border rounded-sm bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm bg-navy text-gold">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-navy">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{COMPANY.vision}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <WhyChooseUs />
      <LeadershipTeam />
    </>
  );
}
