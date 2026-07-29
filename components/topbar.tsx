import Link from "next/link";

export default function Topbar() {
  return <header className="topbar"><Link href="/" className="brand mobile-brand"><span className="brand-mark">P</span><span>Postivo</span></Link><input className="search" placeholder="Search posts, campaigns, or accounts..." aria-label="Search"/><div className="top-actions"><button className="icon-button" aria-label="Help">?</button><button className="icon-button" aria-label="Notifications">♢</button><span className="avatar">DM</span></div></header>;
}
