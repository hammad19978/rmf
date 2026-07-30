"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const highlights = [
  "Professionally structured travel management",
  "Transparent and reliable service delivery",
  "International travel expertise",
  "Headquartered in Islamabad, Pakistan",
];

export function AboutPreview() {
  return (
    <AnimatedSection className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
                alt="Professional travel consultation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden h-48 w-48 overflow-hidden rounded-sm border-4 border-white shadow-xl md:block">
              <Image
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80"
                alt="International destinations"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
            <div className="absolute -top-4 -left-4 h-24 w-24 gold-gradient opacity-20" />
          </div>

          <div>
            <SectionHeading
              subtitle="About Us"
              title="Your Trusted Travel Partner"
              description={COMPANY.overview}
              align="left"
              className="mb-8"
            />
            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-gold transition-colors hover:text-gold-dark"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
