import { NextRequest, NextResponse } from "next/server";

// ============================================================
// CONTACT FORM API ROUTE
//
// To connect to an email provider (Resend, SendGrid, Nodemailer):
// 1. Install the SDK: npm install resend
// 2. Add RESEND_API_KEY to .env
// 3. Uncomment and configure the email sending code below
//
// Example with Resend:
// import { Resend } from "resend";
// const resend = new Resend(process.env.RESEND_API_KEY);
// await resend.emails.send({
//   from: "contact@verse2impress.com",
//   to: "hello@verse2impress.com",
//   subject: `Contact: ${subject} from ${name}`,
//   html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message}</p>`,
// });
// ============================================================

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

function validateContactForm(data: ContactFormData): string | null {
  if (!data.name?.trim()) return "Name is required.";
  if (!data.email?.trim() || !data.email.includes("@")) return "Valid email is required.";
  if (!data.message?.trim() || data.message.length < 10) return "Message must be at least 10 characters.";
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as ContactFormData;
    const { name, email, subject = "General Inquiry", message } = body;

    // Validate
    const validationError = validateContactForm({ name, email, subject, message });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    // Rate limiting check (basic — in production use a proper rate limiter)
    const forwardedFor = req.headers.get("x-forwarded-for");
    console.log(`[Contact] Message from ${name} <${email}> | IP: ${forwardedFor}`);
    console.log(`[Contact] Subject: ${subject}`);
    console.log(`[Contact] Message: ${message.substring(0, 100)}...`);

    // TODO: Send email via provider of choice here

    // Simulate async email send
    await new Promise((resolve) => setTimeout(resolve, 400));

    return NextResponse.json(
      {
        message: "Message received. We'll respond within 24–48 hours.",
        received: { name, email, subject },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact] Error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
