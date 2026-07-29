import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createPortal } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Log in to manage billing." }, { status: 401 });
  const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  if (!user.stripeCustomerId) return NextResponse.json({ url: "/billing?demo=portal" });
  const portal = await createPortal(user.stripeCustomerId, `${origin}/billing`);
  if ("demo" in portal) return NextResponse.json({ url: "/billing?demo=portal" });
  return NextResponse.json({ url: portal.url });
}
