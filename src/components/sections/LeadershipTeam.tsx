"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import { LEADERSHIP } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LeadershipTeam() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Leadership"
          title="Meet Our Team"
          description="Experienced professionals dedicated to delivering excellence in every journey."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="luxury-border group overflow-hidden rounded-sm bg-white shadow-sm transition-all hover:shadow-lg"
            >
              <div className="flex h-32 items-center justify-center bg-navy">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/20 text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                  <User className="h-10 w-10" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-gold">{member.role}</p>
                {"subtitle" in member && member.subtitle && (
                  <p className="mt-1 text-xs text-gray-500">{member.subtitle}</p>
                )}
                {member.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-gray-100 pt-4">
                    {member.highlights.map((highlight) => (
                      <li key={highlight} className="text-xs text-gray-600">
                        • {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
