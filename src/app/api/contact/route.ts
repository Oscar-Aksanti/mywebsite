import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const { name, email, message, company } =
    (body as Record<string, unknown>) ?? {};

  // Honeypot — real visitors never fill a field hidden via CSS.
  if (typeof company === "string" && company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    name.trim().length < 2 ||
    name.length > 120 ||
    !EMAIL_RE.test(email) ||
    email.length > 200 ||
    message.trim().length < 5 ||
    message.length > 5000
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set — contact form cannot send email.");
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "Site Oscar Aksanti <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? "oscaraksanti@gmail.com",
      replyTo: email,
      subject: `Nouveau message de ${name} — site web`,
      text: `${message}\n\n—\n${name}\n${email}`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Resend send failed:", error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
