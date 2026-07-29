import Link from "next/link";
import { NAV } from "@/lib/site";
import { getCurrentUser } from "@/lib/auth";

export async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 font-black tracking-tight" aria-label="PostPulse home">
          <img src="/logo.svg" alt="" className="h-9 w-9" />
          <span className="text-lg">PostPulse</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-ink/70 lg:flex" aria-label="Primary navigation">
          {NAV.map((item) => <Link key={item.href} href={item.href} className="transition hover:text-ink">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          {user ? <Link href="/dashboard" className="hidden text-sm font-bold text-ink/70 hover:text-ink sm:inline-flex">Dashboard</Link> : <Link href="/login" className="hidden text-sm font-bold text-ink/70 hover:text-ink sm:inline-flex">Log in</Link>}
          <Link href="/studio" className="btn-volt py-2.5">Try free</Link>
        </div>
      </div>
    </header>
  );
}
