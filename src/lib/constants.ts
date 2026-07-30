export const COMPANY = {
  name: "RMF Travel & Tours (Private) Limited",
  shortName: "RMF Travel & Tours",
  tagline: "Journeys Crafted With Precision",
  address:
    "Nawaz Town, New Shakrial, Street No.1, Near Paradise Complex, Kurri Road, Islamabad, Pakistan",
  phone: "+92 51 2614994",
  mobile: "+92 333 4096600",
  email: "rmftraveltours77@gmail.com",
  mission:
    "To deliver secure, affordable and professionally managed travel services while ensuring maximum customer satisfaction.",
  vision:
    "To establish RMF Travel & Tours as a leading and trusted travel management company in Pakistan with strong international connectivity.",
  overview:
    "RMF Travel & Tours is a professionally structured travel management company headquartered in Islamabad, Pakistan. The company provides reliable, transparent and high-quality travel services for individuals, families, corporate clients and international travelers.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/visa-consultancy", label: "Visa Consultancy" },
  { href: "/umrah-hajj", label: "Umrah & Hajj" },
  { href: "/tours", label: "Tours" },
  { href: "/corporate-travel", label: "Corporate Travel" },
  { href: "/workforce-solutions", label: "Workforce Solutions" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 35, suffix: "+", label: "Countries Served" },
  { value: 12000, suffix: "+", label: "Happy Travelers" },
  { value: 450, suffix: "+", label: "Corporate Clients" },
  { value: 15, suffix: "+", label: "Years Experience" },
] as const;

export const SERVICES = [
  {
    id: "air-ticketing",
    title: "Air Ticketing",
    description:
      "Domestic and international flight bookings with real-time support and competitive fares.",
    features: [
      "Domestic flights",
      "International flights",
      "Real-time booking support",
    ],
    icon: "Plane",
    href: "/services#air-ticketing",
  },
  {
    id: "umrah-hajj",
    title: "Umrah & Hajj Packages",
    description:
      "Complete pilgrimage solutions with visa processing, hotels, and group arrangements.",
    features: [
      "Visa processing",
      "Hotel reservations",
      "Transportation",
      "Group arrangements",
    ],
    icon: "Moon",
    href: "/umrah-hajj",
  },
  {
    id: "tours",
    title: "Domestic & International Tours",
    description:
      "Curated travel experiences across Pakistan, Europe, Asia, and the Middle East.",
    features: ["Northern Pakistan", "Europe", "Asia", "Middle East"],
    icon: "Globe",
    href: "/tours",
  },
  {
    id: "visa",
    title: "Visa Consultancy",
    description:
      "Expert guidance for visit, business, student, and investment visa applications.",
    features: [
      "Visit Visa",
      "Family Visa",
      "Business Visa",
      "Student Visa",
      "Investment Visa",
      "E-Visa Assistance",
      "Documentation Support",
    ],
    icon: "FileCheck",
    href: "/visa-consultancy",
  },
  {
    id: "corporate",
    title: "Corporate Travel Management",
    description:
      "Streamlined business travel, conferences, and dedicated company travel accounts.",
    features: [
      "Business travel",
      "Conferences",
      "Company travel accounts",
    ],
    icon: "Briefcase",
    href: "/corporate-travel",
  },
  {
    id: "hotel-transport",
    title: "Hotel & Transport",
    description:
      "Worldwide hotel reservations, airport transfers, and end-to-end travel logistics.",
    features: [
      "Worldwide hotel reservations",
      "Airport transfers",
      "Travel logistics",
    ],
    icon: "Hotel",
    href: "/services#hotel-transport",
  },
  {
    id: "workforce",
    title: "Workforce Solutions",
    description:
      "Skilled and unskilled manpower placement with overseas recruitment support.",
    features: [
      "Skilled manpower",
      "Unskilled manpower",
      "Overseas recruitment support",
    ],
    icon: "Users",
    href: "/workforce-solutions",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Professional & Experienced Management",
    description:
      "Led by seasoned travel professionals with decades of combined industry expertise.",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear, upfront pricing with no hidden fees — trust built through honesty.",
  },
  {
    title: "Customer Satisfaction Focused",
    description:
      "Every journey is tailored to exceed expectations and deliver memorable experiences.",
  },
  {
    title: "Quick Response & Support",
    description:
      "Dedicated support team available to assist you before, during, and after travel.",
  },
  {
    title: "Customized Travel Solutions",
    description:
      "Personalized itineraries designed around your preferences, budget, and schedule.",
  },
  {
    title: "Reliable & Trustworthy Services",
    description:
      "A proven track record of dependable service for individuals and corporations alike.",
  },
] as const;

export const LEADERSHIP = [
  {
    name: "Raja Muhammad Faisal",
    role: "Chief Executive Officer / Director",
    highlights: [
      "International travel exposure across Asia, Europe, Middle East and USA",
      "Hajj & Umrah experience",
      "Strategic business planning",
      "Corporate travel expertise",
      "Visa documentation expertise",
    ],
  },
  {
    name: "Adeel Raza",
    role: "Director",
    highlights: [
      "Operations management",
      "Reservations supervision",
      "Customer support",
      "Travel documentation",
      "Quality assurance",
    ],
  },
  {
    name: "Abdul Rahman Khosa",
    role: "International Travel Consultant",
    highlights: [
      "UAE Operations",
      "Qatar Operations",
      "Hajj & Umrah coordination",
      "Arabic language support",
      "Gulf region partnerships",
    ],
  },
  {
    name: "Zulfikar Ali Malik",
    role: "Legal Advisor",
    subtitle: "Advocate High Court Islamabad",
    highlights: [],
  },
  {
    name: "Muhammad Zubair Jilani",
    role: "Senior Accountant & Tax Consultant",
    highlights: [],
  },
] as const;

export const DESTINATIONS = [
  { name: "Saudi Arabia", image: "https://images.unsplash.com/photo-1591604129939-f1efa4d64a60?w=800&q=80" },
  { name: "UAE", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80" },
  { name: "Qatar", image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80" },
  { name: "Thailand", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80" },
  { name: "Malaysia", image: "https://images.unsplash.com/photo-1596422846543-75c683ba5f0c?w=800&q=80" },
  { name: "Singapore", image: "https://images.unsplash.com/photo-1525625176334-1a0d0a5d0a0a?w=800&q=80" },
  { name: "Cambodia", image: "https://images.unsplash.com/photo-1559592413-7e976784cc78?w=800&q=80" },
  { name: "Portugal", image: "https://images.unsplash.com/photo-1555881403-6737b8e88ad2?w=800&q=80" },
  { name: "Spain", image: "https://images.unsplash.com/photo-1543783207-ec64e3570a66?w=800&q=80" },
  { name: "France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80" },
  { name: "Switzerland", image: "https://images.unsplash.com/photo-1530122037263-a5f1f786dab4?w=800&q=80" },
  { name: "Azerbaijan", image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80" },
  { name: "Northern Pakistan", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80" },
] as const;

export const VISA_TYPES = [
  {
    title: "Visit Visa",
    description: "Tourist and short-term visit visas for leisure and family trips worldwide.",
  },
  {
    title: "Family Visa",
    description: "Reunification and family sponsorship visa applications with full documentation.",
  },
  {
    title: "Business Visa",
    description: "Corporate travel visas for meetings, trade fairs, and business expansion.",
  },
  {
    title: "Student Visa",
    description: "Study abroad visa guidance for universities and colleges globally.",
  },
  {
    title: "Investment Visa",
    description: "Golden visa and investment migration programs for qualified applicants.",
  },
  {
    title: "E-Visa Assistance",
    description: "Fast-track electronic visa applications for eligible destinations.",
  },
] as const;

export const SERVICE_OPTIONS = [
  "Air Ticketing",
  "Umrah & Hajj Packages",
  "Domestic & International Tours",
  "Visa Consultancy",
  "Corporate Travel Management",
  "Hotel & Transport",
  "Workforce Solutions",
  "Other",
] as const;

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: "Facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "WhatsApp", href: "https://wa.me/923334096600", icon: "MessageCircle" },
] as const;
