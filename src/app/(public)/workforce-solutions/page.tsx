import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { Users, Wrench, Globe, FileCheck, Building2, Handshake } from "lucide-react";

export const metadata = createMetadata({
  title: "Workforce Solutions",
  description:
    "Skilled and unskilled manpower placement with overseas recruitment support. Workforce solutions from RMF Travel & Tours Pakistan.",
  path: "/workforce-solutions",
});

const solutions = [
  {
    icon: Wrench,
    title: "Skilled Manpower",
    description: "Placement of qualified professionals across various industries in Gulf and international markets.",
  },
  {
    icon: Users,
    title: "Unskilled Manpower",
    description: "Reliable workforce supply for construction, hospitality, and service sector requirements.",
  },
  {
    icon: Globe,
    title: "Overseas Recruitment",
    description: "End-to-end overseas recruitment support including documentation and deployment.",
  },
  {
    icon: FileCheck,
    title: "Documentation",
    description: "Complete visa and work permit documentation assistance for overseas employment.",
  },
  {
    icon: Building2,
    title: "Employer Partnerships",
    description: "Strong partnerships with employers in UAE, Qatar, Saudi Arabia, and beyond.",
  },
  {
    icon: Handshake,
    title: "Compliance Support",
    description: "Ensuring all placements meet regulatory and legal requirements of destination countries.",
  },
];

export default function WorkforceSolutionsPage() {
  return (
    <>
      <PageHero
        title="Workforce Solutions"
        subtitle="Global Recruitment"
        description="Connecting skilled talent with international opportunities."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Solutions"
            title="Workforce & Recruitment Services"
            description="Comprehensive manpower solutions for employers and job seekers seeking international opportunities."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <article
                key={solution.title}
                className="luxury-border rounded-sm bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-navy text-gold">
                  <solution.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">{solution.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold text-navy md:text-3xl">
            Looking For Overseas Employment?
          </h2>
          <p className="mt-4 text-gray-600">
            Whether you are an employer seeking qualified workers or a professional looking for
            international opportunities, RMF Travel & Tours is here to help.
          </p>
          <Button href="/contact" variant="primary" size="lg" className="mt-8">
            Contact Our Team
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
