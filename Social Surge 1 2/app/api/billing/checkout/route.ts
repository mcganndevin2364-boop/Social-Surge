import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { updateUser } from "@/lib/db";
import { createCheckout, type PaidPlan } from "@/lib/stripe";

function originFrom(req: NextRequest) { return req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin; }

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Log in to upgrade." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const plan = String(body.plan || "pro") as PaidPlan;
  const annual = Boolean(body.annual);
  if (plan !== "pro" && plan !== "team") return NextResponse.json({ error: "Invalid plan." }, { status: 400 });
  const origin = originFrom(req);
  const checkout = await createCheckout({ plan, annual, userId: user.id, email: user.email, successUrl: `${origin}/billing?success=1`, cancelUrl: `${origin}/pricing?canceled=1` });
  if ("demo" in checkout) { await updateUser(user.id, { plan }); return NextResponse.json({ url: `/billing?demo=${plan}` }); }
  return NextResponse.json({ url: checkout.url });
}
