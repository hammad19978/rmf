import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not configured");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@rmftravel.com";
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";
  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: {
      email,
      password: hashedPassword,
      name: "RMF Admin",
    },
  });

  const packages = [
    {
      title: "Economy Umrah",
      slug: "economy-umrah",
      destination: "Saudi Arabia",
      description: "7-day economy Umrah package with 3-star hotel near Haram.",
      duration: "7 Days",
      priceFrom: 150000,
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d64a60?w=800&q=80",
      featured: false,
    },
    {
      title: "Standard Umrah",
      slug: "standard-umrah",
      destination: "Saudi Arabia",
      description: "10-day standard Umrah package with 4-star hotel and guided Ziyarat.",
      duration: "10 Days",
      priceFrom: 220000,
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d64a60?w=800&q=80",
      featured: true,
    },
    {
      title: "Dubai Explorer",
      slug: "dubai-explorer",
      destination: "UAE",
      description: "5-day Dubai tour with desert safari and city highlights.",
      duration: "5 Days",
      priceFrom: 180000,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      featured: true,
    },
    {
      title: "Northern Pakistan Adventure",
      slug: "northern-pakistan",
      destination: "Pakistan",
      description: "8-day tour covering Hunza, Skardu, and Naran valleys.",
      duration: "8 Days",
      priceFrom: 95000,
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
      featured: true,
    },
  ];

  for (const pkg of packages) {
    await prisma.tourPackage.upsert({
      where: { slug: pkg.slug },
      update: pkg,
      create: pkg,
    });
  }

  console.log("Seed completed successfully");
  console.log(`Admin email: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
