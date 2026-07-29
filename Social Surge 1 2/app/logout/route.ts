import { NextResponse } from "next/server";
import { sessionCookieOpts } from "@/lib/auth";
export async function GET(req: Request) { const res = NextResponse.redirect(new URL("/", req.url)); const { name, ...opts } = sessionCookieOpts(); res.cookies.set(name, "", { ...opts, maxAge: 0 }); return res; }
