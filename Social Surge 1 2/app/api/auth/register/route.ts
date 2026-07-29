import { NextRequest, NextResponse } from "next/server";
import { registerWithEmail, sessionCookieOpts, signSession } from "@/lib/auth";

function safeNext(next?: string) { return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard"; }

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();
  if (!email || !password) return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  const result = await registerWithEmail(email, password, name);
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: 409 });
  const token = await signSession({ sub: result.user.id, email: result.user.email, plan: result.user.plan });
  const res = NextResponse.json({ ok: true, next: safeNext(body.next) });
  const { name: cookieName, ...opts } = sessionCookieOpts();
  res.cookies.set(cookieName, token, opts);
  return res;
}
