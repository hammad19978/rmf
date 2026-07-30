"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 md:py-20">
      <div className="absolute inset-0 shimmer opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Ready to Begin Your Journey?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          Let our expert consultants craft the perfect travel experience tailored to your needs.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/book" variant="primary" size="lg">
            Book Online
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Get Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
