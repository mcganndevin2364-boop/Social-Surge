"use client";
import { useState } from "react";
import { CheckoutButton } from "../pricing/CheckoutButton";
export function PortalButton() { const [loading, setLoading] = useState(false); async function open() { setLoading(true); try { const res = await fetch("/api/billing/portal", { method: "POST" }); if (res.status === 401) { window.location.href = "/login?next=/billing"; return; } const data = await res.json(); window.location.href = data.url || "/billing"; } finally { setLoading(false); } } return <button type="button" onClick={open} disabled={loading} className="btn-secondary w-full">{loading ? "Opening…" : "Manage billing"}</button>; }
export function BillingActions() { return <div className="grid gap-3 sm:grid-cols-3"><CheckoutButton plan="pro" className="btn-volt w-full">Upgrade to Pro</CheckoutButton><CheckoutButton plan="team" className="btn-primary w-full">Upgrade to Team</CheckoutButton><PortalButton /></div>; }
