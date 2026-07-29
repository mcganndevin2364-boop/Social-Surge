import Link from "next/link";

const features = [
  ["✦", "AI caption studio", "Turn one idea into platform-specific captions, hooks, hashtags, and calls to action."],
  ["↗", "Publish everywhere", "Create once and schedule across Instagram, Facebook, TikTok, LinkedIn, and YouTube."],
  ["▦", "Visual content calendar", "See every campaign, draft, and scheduled post in one drag-and-drop workspace."],
  ["◉", "Clear analytics", "Compare reach, engagement, clicks, and top-performing content across every channel."],
  ["♻", "Evergreen recycling", "Automatically bring back winning content without repeating the same caption."],
  ["✓", "Approvals and teamwork", "Organize drafts, collect feedback, and approve posts before they go live."],
];

export default function HomePage() {
  return (
    <main>
      <header className="container landing-nav">
        <Link href="/" className="brand"><span className="brand-mark">P</span><span>Postivo</span></Link>
        <nav className="nav-links">
          <a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#how">How it works</a>
        </nav>
        <div className="nav-actions"><Link href="/dashboard" className="button secondary small">Log in</Link><Link href="/dashboard" className="button primary small">Start free</Link></div>
      </header>

      <section className="hero">
        <div className="container">
          <span className="eyebrow">✦ Your social media command center</span>
          <h1>Create once. <span>Publish everywhere.</span></h1>
          <p>Plan, write, schedule, and measure every social post from one simple workspace—with AI doing the repetitive work.</p>
          <div className="hero-actions"><Link href="/dashboard" className="button primary">Open the live demo →</Link><a href="#features" className="button secondary">Explore features</a></div>
          <div className="hero-note">No credit card required · Built for creators and small businesses</div>

          <div className="product-shell">
            <div className="product-preview">
              <aside className="preview-side"><div className="preview-brand">✦ Postivo</div><div className="preview-nav"><div className="active">⌂ Overview</div><div>＋ Create post</div><div>▦ Calendar</div><div>⌁ Analytics</div><div>◎ Accounts</div></div></aside>
              <div className="preview-main">
                <div className="preview-head"><div><div className="preview-title">Good morning, Devin</div><small style={{color:"#838a99"}}>Here is how your content is performing.</small></div><span className="button primary small">＋ Create</span></div>
                <div className="preview-grid">
                  {[["Total reach","84.2K"],["Engagement","6.8%"],["Scheduled","18"],["Followers","12.4K"]].map(([a,b])=><div className="mini-stat" key={a}><small>{a}</small><b>{b}</b></div>)}
                </div>
                <div className="preview-panels"><div className="fake-chart"><b>Performance</b><div className="chart-bars">{[42,70,55,86,62,92,76].map((h,i)=><span key={i} style={{height:`${h}%`}} />)}</div></div><div className="fake-list"><b>Upcoming</b>{["Summer launch teaser","3 tips for faster growth","Behind the scenes"].map((p,i)=><div className="fake-post" key={p}><div className="fake-thumb"/><div className="fake-copy"><b>{p}</b><small>{i+1} day{i ? "s" : ""}</small></div></div>)}</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip container" id="how"><div>One post, every channel</div><div className="platforms">{["Instagram","TikTok","Facebook","LinkedIn","YouTube","Threads"].map(x=><span className="platform-pill" key={x}>{x}</span>)}</div></section>

      <section className="section" id="features"><div className="container"><div className="section-heading"><span className="eyebrow">Everything in one place</span><h2>Buffer-level control with Post Bridge simplicity</h2><p>Postivo combines fast cross-posting with the planning, analytics, and collaboration tools needed to grow consistently.</p></div><div className="feature-grid">{features.map(([icon,title,text])=><article className="feature-card" key={title}><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section" id="pricing"><div className="container"><div className="section-heading"><span className="eyebrow">Simple pricing</span><h2>Start lean, then scale</h2><p>Launch with one plan that gives creators and small businesses everything they need.</p></div><div className="pricing-card"><div>Creator Pro</div><div className="price">$29 <small>/ month</small></div><div style={{color:"#aeb5c7"}}>Connect up to 10 social channels.</div><ul><li>Unlimited scheduled posts</li><li>AI captions and rewrites</li><li>Content calendar and queues</li><li>Cross-channel analytics</li><li>Priority support</li></ul><Link href="/dashboard" className="button primary" style={{width:"100%"}}>Start building content</Link></div></div></section>

      <footer className="footer"><div className="container footer-row"><Link href="/" className="brand"><span className="brand-mark">P</span><span>Postivo</span></Link><div>© 2026 Postivo. Built from the Social Surge project.</div></div></footer>
    </main>
  );
}
