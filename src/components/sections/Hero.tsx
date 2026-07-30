"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
        alt="Luxury travel destination"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-4 inline-block rounded-sm border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-medium tracking-widest text-gold uppercase backdrop-blur-sm">
            Premium Travel Management
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {COMPANY.shortName}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-gold md:text-2xl">
            {COMPANY.tagline}
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-200">
            Experience world-class travel services with transparent pricing,
            professional management, and personalized journeys across the globe.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/tours" variant="primary" size="lg">
              Explore Packages
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Talk To A Consultant
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#stats"
          className="flex flex-col items-center gap-2 text-white/60 transition-colors hover:text-gold"
          aria-label="Scroll to statistics"
        >
          <span className="text-xs tracking-widest uppercase">Discover</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
