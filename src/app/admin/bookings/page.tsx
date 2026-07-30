"use client";

import { useEffect, useState } from "react";
import { formatDate, formatDateTime } from "@/lib/utils";

interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  destination: string;
  travelDate: string | null;
  returnDate: string | null;
  passengers: number;
  specialRequests: string | null;
  status: string;
  createdAt: string;
}

const statuses = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/bookings")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setBookings(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b)),
      );
    }
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <h1 className="font-display text-2xl font-bold text-navy md:text-3xl">
        Bookings
      </h1>
      <p className="mt-1 text-gray-600">{bookings.length} total bookings</p>

      <div className="mt-6 overflow-x-auto rounded-sm bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-navy">Traveler</th>
              <th className="px-4 py-3 font-semibold text-navy">Service</th>
              <th className="px-4 py-3 font-semibold text-navy">Destination</th>
              <th className="px-4 py-3 font-semibold text-navy">Dates</th>
              <th className="px-4 py-3 font-semibold text-navy">Pax</th>
              <th className="px-4 py-3 font-semibold text-navy">Status</th>
              <th className="px-4 py-3 font-semibold text-navy">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-navy">{booking.fullName}</p>
                  <p className="text-gray-500">{booking.email}</p>
                  <p className="text-gray-500">{booking.phone}</p>
                </td>
                <td className="px-4 py-3">{booking.serviceType}</td>
                <td className="px-4 py-3">{booking.destination}</td>
                <td className="px-4 py-3">
                  {booking.travelDate ? formatDate(booking.travelDate) : "—"}
                  {booking.returnDate && (
                    <span className="block text-gray-500">
                      → {formatDate(booking.returnDate)}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">{booking.passengers}</td>
                <td className="px-4 py-3">
                  <select
                    value={booking.status}
                    onChange={(e) => updateStatus(booking.id, e.target.value)}
                    className="rounded-sm border border-gray-200 px-2 py-1 text-xs"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {formatDateTime(booking.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <p className="p-8 text-center text-gray-500">No bookings found.</p>
        )}
      </div>
    </div>
  );
}
