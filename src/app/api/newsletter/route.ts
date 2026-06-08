import { NextRequest, NextResponse } from "next/server";

// ============================================================
// NEWSLETTER API ROUTE
//
// To connect to an email service (Mailchimp, ConvertKit, etc.):
// 1. Install the relevant SDK
// 2. Add API keys to .env
// 3. Replace the mock implementation below
//
// Example with Mailchimp:
// import mailchimp from "@mailchimp/mailchimp_marketing";
// mailchimp.setConfig({ apiKey: process.env.MAILCHIMP_API_KEY, server: "us1" });
// await mailchimp.lists.addListMember(process.env.MAILCHIMP_LIST_ID, { email_address: email, status: "subscribed" });
// ============================================================

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    // Validate email
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address required." },
        { status: 400 }
      );
    }

    // TODO: Add to email marketing service here
    // For now, we log and return success
    console.log(`[Newsletter] New subscriber: ${email}`);

    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 300));

    return NextResponse.json(
      { message: "Successfully subscribed!", email },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Newsletter] Error:", error);
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again." },
      { status: 500 }
    );
  }
}
