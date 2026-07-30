import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { COMPANY } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = createMetadata({
  title: "Contact",
  description: `Contact RMF Travel & Tours in Islamabad. Phone: ${COMPANY.phone}, Mobile: ${COMPANY.mobile}. Get expert travel consultation today.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get In Touch"
        description="Our travel consultants are ready to help you plan your next journey."
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80"
      />

      <AnimatedSection className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-navy md:text-3xl">
                Let&apos;s Start Planning
              </h2>
              <p className="mt-4 text-gray-600">
                Reach out to us via phone, email, or the contact form. We typically respond
                within 24 hours on business days.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Head Office</h3>
                    <p className="mt-1 text-sm text-gray-600">{COMPANY.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Phone</h3>
                    <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-gray-600 hover:text-gold">
                      {COMPANY.phone}
                    </a>
                    <a href={`tel:${COMPANY.mobile.replace(/\s/g, "")}`} className="block text-sm text-gray-600 hover:text-gold">
                      {COMPANY.mobile}
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Email</h3>
                    <a href={`mailto:${COMPANY.email}`} className="mt-1 block text-sm text-gray-600 hover:text-gold">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">Business Hours</h3>
                    <p className="mt-1 text-sm text-gray-600">Monday – Saturday</p>
                    <p className="text-sm text-gray-600">9:00 AM – 7:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
