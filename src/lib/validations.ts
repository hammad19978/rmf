import { z } from "zod";
import { SERVICE_OPTIONS } from "./constants";

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  serviceRequired: z.enum(SERVICE_OPTIONS as unknown as [string, ...string[]]),
  travelDestination: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  serviceType: z.enum(SERVICE_OPTIONS as unknown as [string, ...string[]]),
  destination: z.string().min(2, "Destination is required"),
  travelDate: z.string().optional(),
  returnDate: z.string().optional(),
  passengers: z.coerce.number().int().min(1).max(50),
  specialRequests: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password is required"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
