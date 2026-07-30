import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { VISA_TYPES } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { FileCheck, CheckCircle2 } from "lucide-react";

export const metadata = createMetadata({
  title: "Visa Consultancy",
  description:
    "Expert visa consultancy services for visit, family, business, student, and investment visas. Documentation support and e-visa assistance from RMF Travel & Tours.",
  path: "/visa-consultancy",
});

const process = [
  "Initial consultation and eligibility assessment",
  "Document checklist and preparation guidance",
  "Application form completion and review",
  "Embassy appointment scheduling",
  "Follow-up and status tracking",
  "Post-approval travel coordination",
];

export default function VisaConsultancyPage() {
  return (
    <>
      <PageHero
        title="Visa Consultancy"
        subtitle="Expert Guidance"
        description="Navigate complex visa requirements with our experienced documentation specialists."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Visa Types"
            title="Comprehensive Visa Services"
            description="We assist with a wide range of visa categories for destinations worldwide."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VISA_TYPES.map((visa) => (
              <article
                key={visa.title}
                className="luxury-border rounded-sm bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-navy text-gold">
                  <FileCheck className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy">{visa.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{visa.description}</p>
              </article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              subtitle="Our Process"
              title="How We Help You Succeed"
              description="A streamlined approach to maximize your visa approval chances."
              align="left"
            />
            <ul className="space-y-4">
              {process.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-gray-600">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <CheckCircle2 className="mx-auto h-12 w-12 text-gold" />
          <h2 className="mt-4 font-display text-2xl font-bold text-navy md:text-3xl">
            Documentation Support Included
          </h2>
          <p className="mt-3 text-gray-600">
            From document verification to embassy submission, our team handles every detail
            with precision and care.
          </p>
          <Button href="/contact" variant="primary" size="lg" className="mt-8">
            Start Your Visa Application
          </Button>
        </div>
      </AnimatedSection>

      <CTABanner />
    </>
  );
}
