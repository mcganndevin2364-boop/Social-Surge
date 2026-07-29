import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;
export const stripeConfigured = Boolean(key);
const stripe = key ? new Stripe(key) : null;

export type PaidPlan = "pro" | "team";

export function priceIdFor(plan: PaidPlan, annual: boolean): string | null {
  if (plan === "pro") {
    return annual ? process.env.STRIPE_PRICE_PRO_ANNUAL || null : process.env.STRIPE_PRICE_PRO_MONTHLY || null;
  }
  return annual ? process.env.STRIPE_PRICE_TEAM_ANNUAL || null : process.env.STRIPE_PRICE_TEAM_MONTHLY || null;
}

export async function createCheckout(opts: {
  plan: PaidPlan;
  annual: boolean;
  userId: string;
  email: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<{ url: string } | { demo: true }> {
  if (!stripe) return { demo: true };
  const priceId = priceIdFor(opts.plan, opts.annual);
  if (!priceId) return { demo: true };
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: opts.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    metadata: { userId: opts.userId, plan: opts.plan, annual: String(opts.annual) },
    allow_promotion_codes: true,
  });
  return { url: session.url! };
}

export async function createPortal(customerId: string, returnUrl: string): Promise<{ url: string } | { demo: true }> {
  if (!stripe) return { demo: true };
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return { url: session.url };
}

export function constructWebhook(rawBody: string | Buffer, sig: string): Promise<Stripe.Event> {
  if (!stripe) throw new Error("Stripe not configured");
  return stripe.webhooks.constructEventAsync(
    rawBody,
    sig,
    process.env.STRIPE_WEBHOOK_SECRET || ""
  );
}
