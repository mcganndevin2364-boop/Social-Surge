import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "../login/AuthForm";
export const metadata: Metadata = { title: "Sign up", description: "Create a free PostPulse account." };
export default function SignupPage({ searchParams }: { searchParams?: { next?: string } }) { const next = searchParams?.next || "/dashboard"; return <section className="container-page py-20"><div className="mx-auto mb-10 max-w-2xl text-center"><span className="eyebrow">Free account</span><h1 className="mt-5 text-5xl font-black tracking-tight">Start scoring better posts today.</h1><p className="mt-4 text-ink/65">Already have an account? <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-black text-azure">Log in.</Link></p></div><AuthForm mode="signup" next={next} /></section>; }
