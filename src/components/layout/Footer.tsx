import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES, SOCIAL_LINKS } from "@/lib/constants";
import { SocialIcon } from "@/components/ui/Icons";

export function Footer() {
  const serviceLinks = SERVICES.slice(0, 6);

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl font-bold text-white">
                RMF Travel
              </span>
              <span className="mt-1 block text-sm tracking-widest text-gold uppercase">
                & Tours
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {COMPANY.overview.slice(0, 160)}...
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 text-gold transition-all hover:bg-gold hover:text-navy"
                  aria-label={social.label}
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-gray-400 transition-colors hover:text-gold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold text-gold">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{COMPANY.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.mobile.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {COMPANY.mobile}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Clock className="h-4 w-4 text-gold" />
                Mon – Sat: 9:00 AM – 7:00 PM
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            {COMPANY.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
