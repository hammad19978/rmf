"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
}

export function PageHero({
  title,
  subtitle,
  description,
  image = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80",
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden md:min-h-[50vh]">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/75" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {subtitle && (
            <span className="mb-3 inline-block text-sm font-semibold tracking-[0.2em] text-gold uppercase">
              {subtitle}
            </span>
          )}
          <h1 className="font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
              {description}
            </p>
          )}
          <div className="mx-auto mt-6 h-1 w-16 gold-gradient rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
