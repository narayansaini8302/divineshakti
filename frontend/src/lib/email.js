import nodemailer from "nodemailer";

export function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendEmail({ to, subject, html, text, attachments = [] }) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP configuration is not available.");
  }
  if (!to) {
    throw new Error("Recipient email address is not configured.");
  }
  const transporter = createTransporter();
  return transporter.sendMail({
    from: `"DivineShakti" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
    text,
    attachments,
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapEmailLayout(title, bodyHtml) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;color:#1e293b;">
      <div style="background:#7A0E28;padding:20px 24px;color:#ffffff;">
        <h2 style="margin:0;font-size:18px;">${escapeHtml(title)}</h2>
        <p style="margin:4px 0 0;font-size:12px;color:#FCE7EC;">Divine Shakti Labour Solution Pvt. Limited</p>
      </div>
      <div style="padding:24px;background:#ffffff;font-size:14px;line-height:1.6;">
        ${bodyHtml}
      </div>
    </div>
  `;
}

export function buildNotificationEmail(title, data) {
  const rows = Object.entries(data)
    .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== "")
    .map(
      ([key, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;font-weight:bold;width:36%;text-transform:capitalize;">${escapeHtml(key)}</td><td style="padding:8px 12px;border-bottom:1px solid #f1f5f9;">${escapeHtml(val)}</td></tr>`
    )
    .join("");

  const html = wrapEmailLayout(
    title,
    `<table style="width:100%;border-collapse:collapse;">${rows}</table>`
  );
  const text = Object.entries(data)
    .filter(([, val]) => String(val ?? "").trim() !== "")
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  return { html, text };
}

export function buildAcknowledgementEmail({ name, heading, message }) {
  const html = wrapEmailLayout(
    heading,
    `<p>Dear ${escapeHtml(name)},</p><p>${escapeHtml(message)}</p><p style="margin-top:20px;">Best regards,<br/><strong>DivineShakti Team</strong><br/>Divine Shakti Labour Solution Pvt. Limited</p>`
  );
  const text = `Dear ${name},\n\n${message}\n\nBest regards,\nDivine Shakti Labour Solution Pvt. Limited Team`;
  return { html, text };
}
