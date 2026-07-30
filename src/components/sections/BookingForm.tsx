"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, Loader2, Users } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/constants";
import { Input, Textarea, Select } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setStatus("error");
        return;
      }

      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-sm border border-green-200 bg-green-50 p-8 text-center"
      >
        <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
        <h3 className="mt-4 font-display text-xl font-semibold text-navy">
          Booking Request Received!
        </h3>
        <p className="mt-2 text-gray-600">
          Our travel consultants will review your request and contact you within 24 hours.
        </p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Submit Another Booking
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="luxury-border space-y-6 rounded-sm bg-white p-6 shadow-lg md:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Input
          label="Full Name"
          name="fullName"
          required
          placeholder="Your full name"
          error={errors.fullName}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          placeholder="your@email.com"
          error={errors.email}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Input
          label="Phone"
          name="phone"
          type="tel"
          required
          placeholder="+92 300 0000000"
          error={errors.phone}
        />
        <Select
          label="Service Type"
          name="serviceType"
          required
          options={SERVICE_OPTIONS}
          error={errors.serviceType}
        />
      </div>
      <Input
        label="Destination"
        name="destination"
        required
        placeholder="Where would you like to travel?"
        error={errors.destination}
      />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="relative">
          <Input
            label="Travel Date"
            name="travelDate"
            type="date"
            error={errors.travelDate}
          />
          <Calendar className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
        </div>
        <div className="relative">
          <Input
            label="Return Date"
            name="returnDate"
            type="date"
            error={errors.returnDate}
          />
          <Calendar className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
        </div>
        <div className="relative">
          <Input
            label="Passengers"
            name="passengers"
            type="number"
            min={1}
            max={50}
            defaultValue={1}
            error={errors.passengers}
          />
          <Users className="pointer-events-none absolute right-3 top-10 h-4 w-4 text-gray-400" />
        </div>
      </div>
      <Textarea
        label="Special Requests"
        name="specialRequests"
        rows={3}
        placeholder="Any special requirements or preferences..."
        error={errors.specialRequests}
      />

      {status === "error" && !Object.keys(errors).length && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Processing...
          </>
        ) : (
          "Submit Booking Request"
        )}
      </Button>
    </form>
  );
}
