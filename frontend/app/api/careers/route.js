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

    const form = await request.formData();
    const fields = [
      "fullName",
      "email",
      "phone",
      "position",
      "experience",
      "preferredLocation",
      "message",
    ];
    const data = Object.fromEntries(fields.map((key) => [key, sanitizeText(form.get(key))]));
    const resume = form.get("resume");

    if (
      !data.fullName ||
      !isValidEmail(data.email) ||
      !isValidPhone(data.phone) ||
      !data.position ||
      !data.experience
    ) {
      return NextResponse.json(
        { message: "Please provide valid required application information." },
        { status: 400 }
      );
    }

    if (!resume || typeof resume.arrayBuffer !== "function") {
      return NextResponse.json({ message: "A PDF resume is required." }, { status: 400 });
    }

    if (resume.type !== "application/pdf" || !resume.name?.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ message: "Only PDF resumes are accepted." }, { status: 400 });
    }

    const bytes = await resume.arrayBuffer();
    if (bytes.byteLength > 5 * 1024 * 1024) {
      return NextResponse.json({ message: "Resume must be smaller than 5 MB." }, { status: 400 });
    }

    const header = Buffer.from(bytes.slice(0, 5)).toString("ascii");
    if (header !== "%PDF-") {
      return NextResponse.json({ message: "Invalid PDF file content." }, { status: 400 });
    }

    const safeFilename = (resume.name || "resume.pdf").replace(/[^a-zA-Z0-9._-]/g, "_");
    const internal = buildNotificationEmail(`Job Application: ${data.position}`, data);
    await sendEmail({
      to: process.env.RECRUITMENT_EMAIL,
      subject: `Job application: ${data.position}`,
      ...internal,
      attachments: [
        {
          filename: safeFilename,
          content: Buffer.from(bytes),
          contentType: "application/pdf",
        },
      ],
    });

    const ack = buildAcknowledgementEmail({
      name: data.fullName,
      heading: "Application Received",
      message: `Thank you for applying for the ${data.position} role at DivineShakti. Our recruitment team has received your resume and will review your profile.`,
    });
    await sendEmail({
      to: data.email,
      subject: "Application received — DivineShakti",
      ...ack,
    });

    return NextResponse.json({ success: true, message: "Application submitted successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Unable to submit application." },
      { status: 500 }
    );
  }
}
