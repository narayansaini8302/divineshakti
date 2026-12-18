import { NextResponse } from "next/server";
import { buildAcknowledgementEmail, buildNotificationEmail, sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rateLimit";
import { isValidEmail, isValidPhone, sanitizeText } from "@/lib/validation";

export async function POST(request) {
  try {
    const rate = checkRateLimit(request);
    if (!rate.allowed) {
      return NextResponse.json(
        { message: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const data = Object.fromEntries(
      Object.entries(body).map(([key, value]) => [key, sanitizeText(value)])
    );

    if (
      !data.companyName ||
      !data.contactPerson ||
      !isValidEmail(data.email) ||
      !isValidPhone(data.phone) ||
      !data.location ||
      !data.serviceCategory ||
      !data.requirementDescription
    ) {
      return NextResponse.json(
        { message: "Please provide valid required quote information." },
        { status: 400 }
      );
    }

    const internal = buildNotificationEmail(`Quote Request: ${data.serviceCategory}`, data);
    await sendEmail({
      to: process.env.COMPANY_EMAIL,
      subject: `Quote request: ${data.serviceCategory}`,
      ...internal,
    });

    const ack = buildAcknowledgementEmail({
      name: data.contactPerson,
      heading: "Quote Request Received",
      message: `We have received your quote request for ${data.serviceCategory}. Our team will review your requirements and get in touch soon.`,
    });
    await sendEmail({
      to: data.email,
      subject: "Your quote request — DivineShakti",
      ...ack,
    });

    return NextResponse.json({ success: true, message: "Quote request submitted successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Unable to submit quote request." },
      { status: 500 }
    );
  }
}
