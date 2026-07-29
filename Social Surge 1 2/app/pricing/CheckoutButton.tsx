"use client";
import { useState } from "react";
import type { PaidPlan } from "@/lib/stripe";
export function CheckoutButton({ plan, annual, children, className = "btn-primary w-full" }: { plan: PaidPlan; annual?: boolean; children: React.ReactNode; className?: string }) {
  const [loading, setLoading] = useState(false);
  async function checkout() { setLoading(true); try { const res = await fetch("/api/billing/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan, annual: Boolean(annual) }) }); if (res.status === 401) { window.location.href = `/login?next=${encodeURIComponent("/pricing")}`; return; } const data = await res.json(); window.location.href = data.url || "/billing"; } finally { setLoading(false); } }
  return <button type="button" onClick={checkout} disabled={loading} className={className}>{loading ? "Starting…" : children}</button>;
}
