import Link from "next/link";
import StatCard from "@/components/stat-card";

const posts = [
  ["Summer product launch teaser", "Instagram · Today, 6:30 PM", "Scheduled", "scheduled", "▶"],
  ["3 ways to save time every week", "LinkedIn · Tomorrow, 9:15 AM", "Scheduled", "scheduled", "✦"],
  ["Behind the scenes at the ranch", "TikTok · Jul 31, 7:00 PM", "Draft", "draft", "●"],
  ["Customer spotlight: Sarah", "Facebook · Jul 28, 11:00 AM", "Published", "published", "★"],
];

export default function DashboardPage() {
  return <div className="page">
    <div className="page-head"><div><h1>Overview</h1><p>Your content performance and publishing schedule at a glance.</p></div><Link href="/dashboard/composer" className="button primary">＋ Create post</Link></div>
    <div className="stats-grid"><StatCard label="Total reach" value="84.2K" trend="↑ 18.4% this month" icon="↗"/><StatCard label="Engagement rate" value="6.8%" trend="↑ 1.2% this month" icon="♡"/><StatCard label="Scheduled posts" value="18" trend="Across 5 channels" icon="▦"/><StatCard label="Link clicks" value="3,482" trend="↓ 2.1% this month" down icon="⌁"/></div>
    <div className="dashboard-grid">
      <section className="card"><div className="card-head"><h2>Reach and engagement</h2><select className="field" style={{width:"auto"}} defaultValue="30"><option value="30">Last 30 days</option><option value="7">Last 7 days</option></select></div><div className="card-body"><div className="large-chart">{[45,61,52,74,67,84,70,92,78,88,95,82].map((h,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:`${h}%`}}/></div>)}</div><div className="chart-labels">{["Jul 1","3","5","7","9","11","13","15","17","19","21","23"].map(x=><span key={x}>{x}</span>)}</div></div></section>
      <section className="card"><div className="card-head"><h2>Quick actions</h2></div><div className="card-body quick-actions"><Link className="quick-action" href="/dashboard/composer"><span>＋</span><b>Create a post</b><small>Write with AI</small></Link><Link className="quick-action" href="/dashboard/calendar"><span>▦</span><b>Open calendar</b><small>Plan content</small></Link><Link className="quick-action" href="/dashboard/accounts"><span>◎</span><b>Add account</b><small>Connect a channel</small></Link><Link className="quick-action" href="/dashboard/analytics"><span>⌁</span><b>View analytics</b><small>See what works</small></Link></div></section>
    </div>
    <section className="card" style={{marginTop:16}}><div className="card-head"><h2>Upcoming and recent posts</h2><Link href="/dashboard/calendar" className="button ghost small">View calendar →</Link></div><div className="card-body post-list">{posts.map(([title,meta,status,kind,icon])=><div className="post-row" key={title}><div className="post-image">{icon}</div><div className="post-info"><b>{title}</b><small>{meta}</small></div><span className={`status ${kind}`}>{status}</span></div>)}</div></section>
  </div>;
}
