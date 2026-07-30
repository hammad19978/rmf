"use client";

import {
  Briefcase,
  FileCheck,
  Globe,
  Hotel,
  MessageCircle,
  Moon,
  Plane,
  Share2,
  Camera,
  Link2,
  Users,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Plane,
  Moon,
  Globe,
  FileCheck,
  Briefcase,
  Hotel,
  Users,
  Facebook: Share2,
  Instagram: Camera,
  Linkedin: Link2,
  MessageCircle,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? MessageCircle;
  return <Icon className={className} aria-hidden="true" />;
}
