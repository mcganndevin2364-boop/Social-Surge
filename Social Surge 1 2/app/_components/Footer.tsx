import Link from "next/link";
import { NAV, SITE, PLATFORMS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3 font-black tracking-tight"><img src="/logo.svg" alt="" className="h-10 w-10" /><span className="text-xl">{SITE.name}</span></Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-ink/65">{SITE.description}</p>
          <p className="mt-5 text-xs font-semibold text-ink/45">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        </div>
        <div><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Product</h3><ul className="mt-4 space-y-3 text-sm font-semibold text-ink/70">{NAV.map((item) => <li key={item.href}><Link className="hover:text-ink" href={item.href}>{item.label}</Link></li>)}<li><Link className="hover:text-ink" href="/studio">Studio</Link></li></ul></div>
        <div><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Resources</h3><ul className="mt-4 space-y-3 text-sm font-semibold text-ink/70"><li><Link className="hover:text-ink" href="/blog">Blog</Link></li><li><Link className="hover:text-ink" href="/best-social-media-management-tool">Best social media tool</Link></li><li><Link className="hover:text-ink" href="/best-buffer-alternative">Buffer alternative</Link></li><li><Link className="hover:text-ink" href="/contact">Contact</Link></li></ul></div>
        <div><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Platforms</h3><ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold text-ink/70 md:grid-cols-1">{PLATFORMS.map((p) => <li key={p.id}>{p.emoji} {p.label}</li>)}</ul></div>
      </div>
    </footer>
  );
}
