import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import {
  MessageSquare,
  CalendarCheck,
  Clock,
  ArrowRight,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const [inquiryCount, bookingCount, recentInquiries, recentBookings] =
    await Promise.all([
      prisma.inquiry.count(),
      prisma.booking.count(),
      prisma.inquiry.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
      prisma.booking.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

  const pendingBookings = await prisma.booking.count({
    where: { status: "PENDING" },
  });

  const newInquiries = await prisma.inquiry.count({
    where: { status: "NEW" },
  });

  const stats = [
    {
      label: "Total Inquiries",
      value: inquiryCount,
      icon: MessageSquare,
      href: "/admin/inquiries",
      color: "bg-blue-500",
    },
    {
      label: "Total Bookings",
      value: bookingCount,
      icon: CalendarCheck,
      href: "/admin/bookings",
      color: "bg-gold",
    },
    {
      label: "New Inquiries",
      value: newInquiries,
      icon: Clock,
      href: "/admin/inquiries",
      color: "bg-green-500",
    },
    {
      label: "Pending Bookings",
      value: pendingBookings,
      icon: Clock,
      href: "/admin/bookings",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-navy md:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-gray-600">
          Welcome back, {session.email}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-sm bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-navy">{stat.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-sm ${stat.color} text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-sm bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-navy">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="flex items-center gap-1 text-sm text-gold hover:text-gold-dark"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <p className="text-sm text-gray-500">No inquiries yet.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {recentInquiries.map((inquiry) => (
                <li key={inquiry.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-navy">{inquiry.fullName}</p>
                      <p className="text-sm text-gray-500">{inquiry.serviceRequired}</p>
                    </div>
                    <span className="rounded-sm bg-navy/5 px-2 py-1 text-xs font-medium text-navy">
                      {inquiry.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDateTime(inquiry.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-sm bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-navy">
              Recent Bookings
            </h2>
            <Link
              href="/admin/bookings"
              className="flex items-center gap-1 text-sm text-gold hover:text-gold-dark"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {recentBookings.length === 0 ? (
            <p className="text-sm text-gray-500">No bookings yet.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {recentBookings.map((booking) => (
                <li key={booking.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-navy">{booking.fullName}</p>
                      <p className="text-sm text-gray-500">
                        {booking.destination} · {booking.serviceType}
                      </p>
                    </div>
                    <span className="rounded-sm bg-navy/5 px-2 py-1 text-xs font-medium text-navy">
                      {booking.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDateTime(booking.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
