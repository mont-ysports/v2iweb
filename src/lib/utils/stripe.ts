// ============================================================
// STRIPE INTEGRATION — Ready for live connection
//
// To activate Stripe:
// 1. Install: npm install stripe @stripe/stripe-js @stripe/react-stripe-js
// 2. Add STRIPE_SECRET_KEY to .env
// 3. Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to .env
// 4. Uncomment the code below and remove the mock implementations
// ============================================================

import type { Cart, StripeCheckoutSession, StripeLineItem } from "@/lib/types";

// ---- FUTURE STRIPE IMPLEMENTATION ----
// import Stripe from "stripe";
//
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: "2024-11-20",
// });

// ---- MOCK IMPLEMENTATIONS (replace with live Stripe calls) ----

export async function createCheckoutSession(
  cart: Cart,
  customerEmail: string
): Promise<StripeCheckoutSession> {
  // TODO: Replace with actual Stripe checkout session creation
  // const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = cart.items.map(item => ({
  //   price: item.variant.stripePriceId!,
  //   quantity: item.quantity,
  // }));
  //
  // const session = await stripe.checkout.sessions.create({
  //   mode: "payment",
  //   payment_method_types: ["card"],
  //   line_items: lineItems,
  //   customer_email: customerEmail,
  //   success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
  //   cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/cart`,
  //   shipping_address_collection: { allowed_countries: ["US", "CA", "GB"] },
  // });
  //
  // return { id: session.id, url: session.url!, lineItems, customerEmail };

  // MOCK RESPONSE
  const lineItems: StripeLineItem[] = cart.items.map((item) => ({
    price: item.variant.stripePriceId || "price_mock",
    quantity: item.quantity,
  }));

  return {
    id: "cs_mock_" + Date.now(),
    url: "/checkout/mock-success",
    lineItems,
    customerEmail,
  };
}

export async function createPaymentIntent(
  amount: number,
  currency = "usd"
): Promise<{ clientSecret: string }> {
  // TODO: Replace with actual Stripe payment intent
  // const paymentIntent = await stripe.paymentIntents.create({
  //   amount, // in cents
  //   currency,
  //   automatic_payment_methods: { enabled: true },
  // });
  // return { clientSecret: paymentIntent.client_secret! };

  // MOCK RESPONSE
  return { clientSecret: "pi_mock_" + Date.now() + "_secret_mock" };
}

export async function getStripePublishableKey(): Promise<string> {
  return process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_mock";
}
