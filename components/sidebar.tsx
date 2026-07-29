"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["/dashboard", "⌂", "Overview"],
  ["/dashboard/composer", "＋", "Create"],
  ["/dashboard/calendar", "▦", "Calendar"],
  ["/dashboard/analytics", "⌁", "Analytics"],
  ["/dashboard/accounts", "◎", "Accounts"],
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sidebar">
      <Link href="/" className="brand"><span className="brand-mark">P</span><span>Postivo</span></Link>
      <nav className="sidebar-nav">
        {items.map(([href, icon, label]) => {
          const active = href === "/dashboard" ? path === href : path.startsWith(href);
          return <Link key={href} href={href} className={`sidebar-link ${active ? "active" : ""}`}><span className="sidebar-icon">{icon}</span><span>{label}</span></Link>;
        })}
      </nav>
      <div className="sidebar-bottom"><div className="user-row"><span className="avatar">DM</span><div><b>Devin McGann</b><small>Creator Pro</small></div></div></div>
    </aside>
  );
}
