import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "./AuthForm";
export const metadata: Metadata = { title: "Log in", description: "Log in to your PostPulse account." };
export default function LoginPage({ searchParams }: { searchParams?: { next?: string } }) { const next = searchParams?.next || "/dashboard"; return <section className="container-page py-20"><div className="mx-auto mb-10 max-w-2xl text-center"><span className="eyebrow">Welcome back</span><h1 className="mt-5 text-5xl font-black tracking-tight">Log in to PostPulse</h1><p className="mt-4 text-ink/65">No account yet? <Link href={`/signup?next=${encodeURIComponent(next)}`} className="font-black text-azure">Create one free.</Link></p></div><AuthForm mode="login" next={next} /></section>; }
