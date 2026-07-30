# RMF Travel & Tours — Premium Travel Agency Website

A production-ready luxury travel agency website for **RMF Travel & Tours (Private) Limited**, built with Next.js, TypeScript, Tailwind CSS, Framer Motion, PostgreSQL, and Prisma.

## Features

- **9 Public Pages**: Home, About, Services, Visa Consultancy, Umrah & Hajj, Tours, Corporate Travel, Workforce Solutions, Contact
- **Online Booking System**: Submit travel booking requests with full details
- **Lead Generation Forms**: Contact inquiries with service and destination selection
- **Admin Dashboard**: Manage inquiries and bookings with status updates
- **Premium Design**: Dark Navy (#0F172A), Gold (#D4AF37), White luxury theme
- **Framer Motion Animations**: Smooth scroll-triggered animations throughout
- **Fully Responsive**: Mobile-first design for all screen sizes
- **SEO Optimized**: Metadata, sitemap, robots.txt, Open Graph tags

## Tech Stack

- Next.js 15+ (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- PostgreSQL + Prisma ORM
- JWT Authentication (Admin)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update DATABASE_URL and JWT_SECRET in .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed admin user and sample packages
npx prisma db seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the website.

Admin dashboard: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Default admin credentials (change after first login):
- Email: `admin@rmftravel.com`
- Password: `ChangeMe123!`

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Public website pages
│   ├── admin/             # Admin dashboard
│   └── api/               # API routes
├── components/
│   ├── admin/             # Admin components
│   ├── layout/            # Header, Footer, SiteLayout
│   ├── sections/          # Page sections (Hero, Stats, etc.)
│   └── ui/                # Reusable UI components
├── lib/
│   ├── constants.ts       # Company data and content
│   ├── prisma.ts          # Database client
│   ├── auth.ts            # JWT session management
│   └── validations.ts     # Zod schemas
└── generated/prisma/      # Prisma client output
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for admin JWT tokens |
| `ADMIN_EMAIL` | Default admin email for seeding |
| `ADMIN_PASSWORD` | Default admin password for seeding |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for SEO |

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma database GUI
```

## Company Information

**RMF Travel & Tours (Private) Limited**
- Tagline: Journeys Crafted With Precision
- Head Office: Nawaz Town, New Shakrial, Street No.1, Near Paradise Complex, Kurri Road, Islamabad, Pakistan
- Phone: +92 51 2614994
- Mobile: +92 333 4096600
- Email: rmftraveltours77@gmail.com

## License

Private — All rights reserved by RMF Travel & Tours (Private) Limited.
