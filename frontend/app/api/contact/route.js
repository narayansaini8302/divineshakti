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
      !data.fullName ||
      !isValidEmail(data.email) ||
      !isValidPhone(data.phone) ||
      !data.subject ||
      !data.enquiryType ||
      !data.message
    ) {
      return NextResponse.json(
        { message: "Please provide valid required information." },
        { status: 400 }
      );
    }

    const internal = buildNotificationEmail("New Website Enquiry", data);
    await sendEmail({
      to: process.env.COMPANY_EMAIL,
      subject: `Website enquiry: ${data.subject}`,
      ...internal,
    });

    const ack = buildAcknowledgementEmail({
      name: data.fullName,
      heading: "Enquiry Received",
      message:
        "Thank you for contacting DivineShakti. Our team has received your enquiry and will respond shortly.",
    });
    await sendEmail({
      to: data.email,
      subject: "We received your enquiry — DivineShakti",
      ...ack,
    });

    return NextResponse.json({ success: true, message: "Enquiry submitted successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Unable to submit enquiry." },
      { status: 500 }
    );
  }
}
