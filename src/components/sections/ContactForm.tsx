"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/constants";
import { Input, Textarea, Select } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  variant?: "default" | "compact";
}

export function ContactForm({ variant = "default" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/inquiries", {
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
          Thank You!
        </h3>
        <p className="mt-2 text-gray-600">
          Your inquiry has been submitted. Our team will contact you shortly.
        </p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Submit Another Inquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        variant === "compact"
          ? "space-y-4"
          : "luxury-border space-y-6 rounded-sm bg-white p-6 shadow-lg md:p-8"
      }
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
          label="Service Required"
          name="serviceRequired"
          required
          options={SERVICE_OPTIONS}
          error={errors.serviceRequired}
        />
      </div>
      <Input
        label="Travel Destination"
        name="travelDestination"
        placeholder="e.g. Dubai, Saudi Arabia, Europe"
        error={errors.travelDestination}
      />
      <Textarea
        label="Message"
        name="message"
        required
        rows={4}
        placeholder="Tell us about your travel plans..."
        error={errors.message}
      />

      {status === "error" && !Object.keys(errors).length && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full md:w-auto"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Send Inquiry
          </>
        )}
      </Button>
    </form>
  );
}
