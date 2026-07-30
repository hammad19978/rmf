import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0]?.toString();
        if (field) errors[field] = issue.message;
      });
      return NextResponse.json({ errors }, { status: 400 });
    }

    const booking = await prisma.booking.create({
      data: {
        fullName: result.data.fullName,
        email: result.data.email,
        phone: result.data.phone,
        serviceType: result.data.serviceType,
        destination: result.data.destination,
        travelDate: result.data.travelDate ? new Date(result.data.travelDate) : null,
        returnDate: result.data.returnDate ? new Date(result.data.returnDate) : null,
        passengers: result.data.passengers,
        specialRequests: result.data.specialRequests ?? null,
      },
    });

    return NextResponse.json({ success: true, id: booking.id }, { status: 201 });
  } catch (error) {
    console.error("Booking creation error:", error);
    return NextResponse.json(
      { error: "Failed to submit booking. Please try again." },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Booking fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}
