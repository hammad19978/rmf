"use client";

import { useEffect, useState } from "react";
import { formatDateTime } from "@/lib/utils";

interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  travelDestination: string | null;
  message: string;
  status: string;
  createdAt: string;
}

const statuses = ["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "CLOSED"];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/inquiries")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setInquiries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      setInquiries((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i)),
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
        Inquiries
      </h1>
      <p className="mt-1 text-gray-600">{inquiries.length} total inquiries</p>

      <div className="mt-6 overflow-x-auto rounded-sm bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-navy">Name</th>
              <th className="px-4 py-3 font-semibold text-navy">Contact</th>
              <th className="px-4 py-3 font-semibold text-navy">Service</th>
              <th className="px-4 py-3 font-semibold text-navy">Destination</th>
              <th className="px-4 py-3 font-semibold text-navy">Status</th>
              <th className="px-4 py-3 font-semibold text-navy">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <p className="font-medium text-navy">{inquiry.fullName}</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                    {inquiry.message}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p>{inquiry.email}</p>
                  <p className="text-gray-500">{inquiry.phone}</p>
                </td>
                <td className="px-4 py-3">{inquiry.serviceRequired}</td>
                <td className="px-4 py-3">{inquiry.travelDestination ?? "—"}</td>
                <td className="px-4 py-3">
                  <select
                    value={inquiry.status}
                    onChange={(e) => updateStatus(inquiry.id, e.target.value)}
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
                  {formatDateTime(inquiry.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {inquiries.length === 0 && (
          <p className="p-8 text-center text-gray-500">No inquiries found.</p>
        )}
      </div>
    </div>
  );
}
