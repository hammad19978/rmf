import { PageHero } from "@/components/sections/PageHero";
import { BookingForm } from "@/components/sections/BookingForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { createMetadata } from "@/lib/metadata";
import { Shield, Clock, Headphones } from "lucide-react";

export const metadata = createMetadata({
  title: "Book Online",
  description:
    "Book your travel online with RMF Travel & Tours. Submit a booking request for flights, tours, Umrah packages, visa services, and more.",
  path: "/book",
});

const benefits = [
  { icon: Shield, title: "Secure Booking", description: "Your information is protected and handled confidentially." },
  { icon: Clock, title: "Quick Response", description: "Our team responds within 24 hours on business days." },
  { icon: Headphones, title: "Expert Support", description: "Dedicated consultants guide you through every step." },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book Online"
        subtitle="Easy Booking"
        description="Submit your travel request and our consultants will craft the perfect itinerary."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-navy">
                Why Book With Us?
              </h2>
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-gold/20 text-gold">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-2">
              <BookingForm />
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
