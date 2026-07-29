import { NextRequest, NextResponse } from "next/server";
import { loginWithEmail, sessionCookieOpts, signSession } from "@/lib/auth";

function safeNext(next?: string) { return next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard"; }

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!email || !password) return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  const result = await loginWithEmail(email, password);
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: 401 });
  const token = await signSession({ sub: result.user.id, email: result.user.email, plan: result.user.plan });
  const res = NextResponse.json({ ok: true, next: safeNext(body.next) });
  const { name, ...opts } = sessionCookieOpts();
  res.cookies.set(name, token, opts);
  return res;
}
