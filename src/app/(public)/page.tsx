import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { LeadershipTeam } from "@/components/sections/LeadershipTeam";
import { Destinations } from "@/components/sections/Destinations";
import { ContactForm } from "@/components/sections/ContactForm";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Home",
  description:
    "RMF Travel & Tours — premium travel management in Islamabad. Air ticketing, Umrah & Hajj packages, visa consultancy, corporate travel, and international tours.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <Destinations />
      <LeadershipTeam />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Get In Touch"
            title="Plan Your Next Journey"
            description="Fill out the form below and our travel consultants will get back to you within 24 hours."
          />
          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
