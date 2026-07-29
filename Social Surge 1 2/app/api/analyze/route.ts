import { NextRequest, NextResponse } from "next/server";
import { analyzePost } from "@/lib/ai";
import { getCurrentUser } from "@/lib/auth";
import { incrementUsage, saveResult } from "@/lib/db";
import { getPlan } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const text = String(body.text || "").trim();
  const platform = String(body.platform || "x");
  const imagePresent = Boolean(body.imagePresent);
  if (text.length < 8) return NextResponse.json({ error: "Paste at least 8 characters to score a post." }, { status: 400 });
  if (text.length > 8000) return NextResponse.json({ error: "Please keep drafts under 8,000 characters." }, { status: 400 });

  const user = await getCurrentUser();
  if (user) {
    const plan = getPlan(user.plan);
    const thisMonth = new Date().toISOString().slice(0, 7);
    const used = user.usageMonth === thisMonth ? user.analysesUsed : 0;
    if (plan.limits.analysesPerMonth > -1 && used >= plan.limits.analysesPerMonth) {
      return NextResponse.json({ error: "Monthly free analysis limit reached. Upgrade to keep scoring posts." }, { status: 402 });
    }
  }

  const result = await analyzePost(text, platform, imagePresent);
  result.userId = user?.id ?? null;
  await saveResult({ id: result.id, userId: user?.id ?? null, analysis: result, createdAt: result.createdAt });
  if (user) await incrementUsage(user.id);
  return NextResponse.json({ ok: true, result });
}
