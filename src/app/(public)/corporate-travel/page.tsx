import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { Briefcase, Plane, Users, BarChart3, Shield, Clock } from "lucide-react";

export const metadata = createMetadata({
  title: "Corporate Travel",
  description:
    "Corporate travel management for businesses — business travel, conferences, company travel accounts, and expense reporting from RMF Travel & Tours.",
  path: "/corporate-travel",
});

const services = [
  {
    icon: Plane,
    title: "Business Travel",
    description: "Efficient booking and management of domestic and international business trips.",
  },
  {
    icon: Users,
    title: "Conference Travel",
    description: "Group travel coordination for conferences, seminars, and corporate events.",
  },
  {
    icon: Briefcase,
    title: "Travel Accounts",
    description: "Dedicated company travel accounts with consolidated billing and reporting.",
  },
  {
    icon: BarChart3,
    title: "Expense Management",
    description: "Detailed travel expense reports and cost optimization strategies.",
  },
  {
    icon: Shield,
    title: "Travel Policy Compliance",
    description: "Ensure all bookings align with your company's travel policies.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance for urgent travel changes and emergencies.",
  },
];

export default function CorporateTravelPage() {
  return (
    <>
      <PageHero
        title="Corporate Travel Management"
        subtitle="Business Solutions"
        description="Streamlined travel management for organizations of all sizes."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Corporate Services"
            title="Travel Management For Business"
            description="Reduce costs, increase efficiency, and provide your team with seamless travel experiences."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="luxury-border rounded-sm bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-navy text-gold">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="navy-gradient py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Partner With RMF Travel
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Join hundreds of corporate clients who trust us for their business travel needs.
            Contact us for a customized corporate travel proposal.
          </p>
          <Button href="/contact" variant="primary" size="lg" className="mt-8">
            Request Corporate Proposal
          </Button>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
