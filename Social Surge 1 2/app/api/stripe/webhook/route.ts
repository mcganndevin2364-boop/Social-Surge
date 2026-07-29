import { NextRequest, NextResponse } from "next/server";
import { constructWebhook } from "@/lib/stripe";
import { updateUser } from "@/lib/db";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  try {
    const raw = await req.text();
    const event = await constructWebhook(raw, sig);
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan === "team" ? "team" : session.metadata?.plan === "pro" ? "pro" : undefined;
      const customer = typeof session.customer === "string" ? session.customer : undefined;
      const subscription = typeof session.subscription === "string" ? session.subscription : undefined;
      if (userId && plan) await updateUser(userId, { plan, stripeCustomerId: customer, stripeSubscriptionId: subscription });
    }
    return NextResponse.json({ received: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
