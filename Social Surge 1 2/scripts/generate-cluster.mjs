// Generates lib/cluster-data.ts — a large, real long-tail comparison blog cluster.
// Re-run `node scripts/generate-cluster.mjs` any time; bump the loops to scale to hundreds.
import { writeFileSync } from "fs";
import { join } from "path";

const SITE = "PostPulse";
const COMP = [
  { slug: "hootsuite", name: "Hootsuite", price: "from $99/mo", best: "large orgs needing listening & bulk scheduling", strong: "deep social listening and bulk CSV scheduling", win: "Predicts performance before you publish and bills flat, not per seat." },
  { slug: "sprout-social", name: "Sprout Social", price: "from $199/user/mo", best: "mid-market teams wanting reporting", strong: "best-in-class analytics and a unified Smart Inbox", win: "Scores a post in seconds for about 1/16th the entry price." },
  { slug: "later", name: "Later", price: "from ~$17/mo", best: "visual-first creators", strong: "a drag-and-drop visual planner and link-in-bio", win: "Scores any network (not just visual) and audits your image." },
  { slug: "loomly", name: "Loomly", price: "from ~$26/mo", best: "teams wanting guidance", strong: "post ideas, brand guidelines, and approvals", win: "Tells you IF a post will land, then rewrites it for every network." },
  { slug: "socialbee", name: "SocialBee", price: "from $29/mo", best: "SMBs automating evergreen", strong: "category queues and evergreen recycling", win: "Adds predictive scoring and a vision audit at a lower price." },
  { slug: "met-edgar", name: "MeetEdgar", price: "from $29/mo", best: "solo pros recycling content", strong: "set-and-forget evergreen recycling", win: "Improves the content itself, not just recycles it." },
  { slug: "sendible", name: "Sendible", price: "from $25/mo", best: "agencies & client reporting", strong: "white-label reports and client dashboards", win: "Adds predictive scoring and visual audits as shareable cards." },
  { slug: "agorapulse", name: "Agorapulse", price: "from $79/mo", best: "growing teams needing an inbox", strong: "a unified social inbox and benchmarks", win: "About 1/6th the entry price with pre-publish prediction." },
  { slug: "coschedule", name: "CoSchedule", price: "from ~$19/mo", best: "marketing teams unifying campaigns", strong: "a unified marketing calendar", win: "Focuses on post performance prediction, not just planning." },
  { slug: "publer", name: "Publer", price: "from ~$10/mo", best: "small teams wanting control", strong: "pay-by-account flexibility and long history", win: "Predicts engagement and rewrites for all 7 networks." },
  { slug: "metricool", name: "Metricool", price: "free + from $25/mo", best: "data-focused teams", strong: "analytics-first scheduling and ad data", win: "Predicts engagement, not just reports it." },
  { slug: "zoho-social", name: "Zoho Social", price: "from $10/mo", best: "Zoho ecosystem users", strong: "Zoho CRM integration and SmartQ timing", win: "Predictive scoring that's suite-agnostic, no lock-in." },
];

const PLATFORMS = [
  { id: "x", name: "X (Twitter)", time: "Tue–Thu, 9–11am & 6–8pm", tip: "Brevity and replies win; lead with a question." },
  { id: "instagram", name: "Instagram", time: "Wed & Fri, 11am & 7pm", tip: "Strong hook in line one; Reels perform later at night." },
  { id: "linkedin", name: "LinkedIn", time: "Tue–Thu, 8–10am", tip: "Professional, value-first tone; end with a discussion prompt." },
  { id: "facebook", name: "Facebook", time: "Tue & Thu, 9am & 1–3pm", tip: "Conversation-driven posts earn reach." },
  { id: "tiktok", name: "TikTok", time: "Tue–Wed, 7–10am & 7–11pm", tip: "Hook in the first second; captions support, not replace." },
  { id: "threads", name: "Threads", time: "Mon–Fri, 10am–noon", tip: "Casual, conversational, reply-driven." },
  { id: "bluesky", name: "Bluesky", time: "Tue–Thu, 9–11am", tip: "Text-native; a sharp take travels." },
];

const NICHES = [
  { id: "coaches", name: "coaches", ideas: ["a client win", "a myth in your field", "a tough-love tip", "a behind-the-scenes moment"] },
  { id: "ecommerce", name: "ecommerce brands", ideas: ["a product close-up", "a customer review", "a limited drop", "a how-to with your product"] },
  { id: "saas", name: "SaaS startups", ideas: ["a quick tip", "a lesson learned", "a feature in one screenshot", "a contrarian take"] },
  { id: "restaurants", name: "restaurants", ideas: ["tonight's special", "a kitchen moment", "a regular's story", "a behind-the-pass clip"] },
  { id: "realestate", name: "real estate agents", ideas: ["a listing hook", "a neighborhood tip", "a market myth", "a client win"] },
  { id: "fitness", name: "fitness creators", ideas: ["a form tip", "a myth busted", "a 30-day challenge", "a transformation story"] },
  { id: "authors", name: "authors", ideas: ["a line from the book", "a writing tip", "a character question", "a launch countdown"] },
];

const posts = [];
let n = 0;
function add(p) { posts.push(p); n++; }

// 1) Pairwise comparisons (top-8 × top-8, excluding self) — the comparison-cluster core
const top = COMP.slice(0, 8);
for (const a of top) {
  for (const b of top) {
    if (a.slug === b.slug) continue;
    const slug = `${a.slug}-vs-${b.slug}`;
    add({
      slug,
      title: `${a.name} vs ${b.name}: Which Should You Use in 2026?`,
      description: `An honest ${a.name} vs ${b.name} comparison — pricing, strengths, and the job each does best.`,
      date: "2026-04-01",
      category: "Comparisons",
      author: "Maya Okonkwo",
      tlDr: `${a.name} is strong at ${a.strong}. ${b.name} is strong at ${b.strong}. ${SITE} predicts performance and rewrites for every network on one flat price.`,
      tags: ["comparison", a.name, b.name],
      source: "cluster",
      bodyHtml: `<p>Choosing between ${a.name} and ${b.name} comes down to the job you need done. Here's the honest split.</p>
<h2>${a.name} is strong at…</h2><p>${a.strong} — best for ${a.best} (${a.price}).</p>
<h2>${b.name} is strong at…</h2><p>${b.strong} — best for ${b.best} (${b.price}).</p>
<h2>Where ${SITE} wins</h2><p>${SITE} ${a.win} It also ${b.win.replace(/^./, (c) => c.toLowerCase())}</p>
<blockquote>Match the tool to the job, not the logo.</blockquote>
<p>Want to predict performance before you publish? <a href="/studio">Try ${SITE} free</a>. Prefer a deeper look? <a href="/vs/${a.slug}">${SITE} vs ${a.name} →</a> and <a href="/vs/${b.slug}">${SITE} vs ${b.name} →</a>.</p>`,
    });
  }
}

// 2) "Is X worth it?"
for (const c of COMP) {
  add({
    slug: `is-${c.slug}-worth-it`,
    title: `Is ${c.name} Worth It in 2026? An Honest Take`,
    description: `Is ${c.name} worth the price? We break down who ${c.name} is for, what it costs (${c.price}), and where it falls short.`,
    date: "2026-04-03",
    category: "Comparisons",
    author: "Maya Okonkwo",
    tlDr: `${c.name} (${c.price}) is worth it if you need ${c.strong}. It falls short on predicting performance and per-channel/per-seat pricing — exactly where ${SITE} wins.`,
    tags: ["worth it", c.name, "pricing"],
    source: "cluster",
    bodyHtml: `<p>${c.name} is a popular pick for ${c.best}. But "worth it" depends on what you're optimizing for.</p>
<h2>What you get</h2><p>${c.strong}. Pricing starts ${c.price}.</p>
<h2>Where it falls short</h2><p>Like most schedulers, ${c.name} reports after you post — it doesn't predict. And pricing can climb with per-channel or per-seat models.</p>
<blockquote>Worth it for scheduling. Less so for knowing a post will land.</blockquote>
<h2>The alternative</h2><p><a href="/studio">${SITE}</a> scores every post 0–100 before you publish, rewrites for all 7 networks, and bills one flat price. <a href="/vs/${c.slug}">Full ${SITE} vs ${c.name} comparison →</a>.</p>`,
  });
}

// 3) "X pricing"
for (const c of COMP) {
  add({
    slug: `${c.slug}-pricing-2026`,
    title: `${c.name} Pricing in 2026: What You Actually Pay`,
    description: `A clear breakdown of ${c.name} pricing (${c.price}), hidden limits, and how it compares to a flat-priced alternative.`,
    date: "2026-04-05",
    category: "Comparisons",
    author: "Maya Okonkwo",
    tlDr: `${c.name} starts ${c.price}. Watch for per-channel or per-seat add-ons as you grow. ${SITE} is one flat $12/mo for every network.`,
    tags: ["pricing", c.name],
    source: "cluster",
    bodyHtml: `<p>${c.name} is positioned for ${c.best}, with pricing from ${c.price}.</p>
<h2>The headline number</h2><p>${c.price} gets you ${c.strong.toLowerCase()}.</p>
<h2>The fine print</h2><p>As teams grow, per-channel or per-seat billing can stack. A 10-network setup on per-channel tools often lands at $50–110/mo.</p>
<blockquote>Always price it at the scale you'll actually run.</blockquote>
<h2>Flat alternative</h2><p><a href="/pricing">${SITE}</a> is $12/mo flat and covers all 7 networks with unlimited analyses. <a href="/vs/${c.slug}">Compare ${SITE} vs ${c.name} →</a>.</p>`,
  });
}

// 4) "Best X alternative"
for (const c of COMP) {
  add({
    slug: `best-${c.slug}-alternative`,
    title: `Best ${c.name} Alternative in 2026 (Ranked)`,
    description: `Looking for a ${c.name} alternative? We rank the top options on pricing, features, and whether they predict performance.`,
    date: "2026-04-07",
    category: "Comparisons",
    author: "Maya Okonkwo",
    tlDr: `If you want scheduling, later tools fit. If you want to predict performance and avoid per-channel billing, ${SITE} is the strongest ${c.name} alternative.`,
    tags: ["alternative", c.name],
    source: "cluster",
    bodyHtml: `<p>${c.name} is a fine tool for ${c.best}, but it's not the only option — and not always the best fit.</p>
<h2>What to look for in an alternative</h2><ul><li>Predictive scoring, not just reporting</li><li>Flat pricing that scales with you</li><li>Multi-network rewrites in one click</li><li>A shareable scorecard</li></ul>
<h2>Where ${SITE} fits</h2><p><a href="/studio">${SITE}</a> scores posts before you publish, rewrites for every network, audits your image, and shares a card — for one flat price. <a href="/vs/${c.slug}">See the full ${SITE} vs ${c.name} breakdown →</a>.</p>
<p>Also read: <a href="/best-buffer-alternative">Best Buffer alternative →</a>.</p>`,
  });
}

// 5) Best time per platform
for (const p of PLATFORMS) {
  add({
    slug: `best-time-to-post-${p.id}`,
    title: `Best Time to Post on ${p.name} (Data-Backed)`,
    description: `The best times to post on ${p.name}: ${p.time}. Plus why testing against your own audience beats any generic chart.`,
    date: "2026-04-09",
    category: "Strategy",
    author: "Maya Okonkwo",
    tlDr: `Default windows for ${p.name}: ${p.time}. ${p.tip} Test three windows, keep the winner.`,
    tags: ["timing", p.name],
    source: "cluster",
    bodyHtml: `<p>There's no universal best time, but ${p.name} has strong defaults worth testing.</p>
<h2>Start here</h2><p>${p.time}.</p>
<h2>The rule that actually matters</h2><p>${p.tip}</p>
<blockquote>Test three windows, keep the winner, repeat.</blockquote>
<p>${SITE} includes <a href="/features">best-time intelligence</a> per platform so the optimized post ships when it can do the most work. <a href="/studio">Try it free →</a>.</p>`,
  });
}

// 6) Engagement per platform
for (const p of PLATFORMS) {
  add({
    slug: `get-more-engagement-${p.id}`,
    title: `How to Get More Engagement on ${p.name} (Practical)`,
    description: `A practical playbook to get more engagement on ${p.name} — hook, format, and CTA that fit the network.`,
    date: "2026-04-11",
    category: "Growth",
    author: "Maya Okonkwo",
    tlDr: `On ${p.name}: ${p.tip} Lead with a hook, keep it scannable, and end with one clear ask. Score it before you post.`,
    tags: ["engagement", p.name],
    source: "cluster",
    bodyHtml: `<p>More engagement on ${p.name} starts before you publish. Three levers:</p>
<ul><li><strong>Hook:</strong> earn the first line. ${p.tip}</li><li><strong>Format:</strong> match length and tone to ${p.name}.</li><li><strong>CTA:</strong> one clear ask — comment, save, share.</li></ul>
<blockquote>The post that gets a reply in the first hour out-reaches the perfect-but-ignored one.</blockquote>
<p><a href="/studio">Paste your draft into ${SITE}</a>, pick ${p.name}, and get a 0–100 score plus a network-perfect rewrite. <a href="/features">See how scoring works →</a>.</p>`,
  });
}

// 7) Hashtags per platform
for (const p of PLATFORMS) {
  add({
    slug: `hashtags-${p.id}`,
    title: `${p.name} Hashtag Strategy That Actually Works`,
    description: `The right hashtag count and type for ${p.name} — and why relevance beats volume.`,
    date: "2026-04-13",
    category: "Growth",
    author: "Maya Okonkwo",
    tlDr: `On ${p.name}, use relevant tags over broad ones and keep the count network-appropriate. ${SITE} suggests them per platform.`,
    tags: ["hashtags", p.name],
    source: "cluster",
    bodyHtml: `<p>Hashtags are a discovery lever, not decoration — and the right count depends on ${p.name}.</p>
<h2>Keep it relevant</h2><p>Specific tags (#b2bmarketing) outperform broad ones (#love).</p>
<blockquote>One perfect hashtag beats ten random ones.</blockquote>
<p><a href="/studio">Add your draft to ${SITE}</a> and it suggests hashtags tuned to ${p.name}'s sweet spot, copyable in one click. <a href="/features">See the hashtag score →</a>.</p>`,
  });
}

// 8) Niche content ideas
for (const niche of NICHES) {
  add({
    slug: `social-post-ideas-${niche.id}`,
    title: `Social Media Post Ideas for ${niche.name} (That Actually Get Engagement)`,
    description: `Stuck for content? Here are proven social media post ideas for ${niche.name}, with angles you can post this week.`,
    date: "2026-04-15",
    category: "Tutorials",
    author: "Maya Okonkwo",
    tlDr: `For ${niche.name}: post about ${niche.ideas.slice(0, 2).join(", ")}. Score each before publishing to beat your benchmark.`,
    tags: ["content ideas", niche.name],
    source: "cluster",
    bodyHtml: `<p>When you're stuck, borrow these angles for ${niche.name}:</p>
<ul>${niche.ideas.map((i) => `<li>${i}</li>`).join("")}</ul>
<h2>Make them land</h2><p>For each idea: lead with a hook, keep it scannable, end with a CTA. Then <a href="/studio">score it in ${SITE}</a> so the weak ones never go out.</p>
<blockquote>Consistency beats brilliance. Score consistently and the wins compound.</blockquote>
<p>See more: <a href="/for/creators">PostPulse for creators →</a> · <a href="/pricing">Plans →</a>.</p>`,
  });
}

const header = `// AUTO-GENERATED by scripts/generate-cluster.mjs — do not edit by hand.\nimport type { Post } from "./blog-types";\n\nexport const CLUSTER_POSTS: Post[] = ${JSON.stringify(posts, null, 2)};\n`;
writeFileSync(join(process.cwd(), "lib", "cluster-data.ts"), header);
console.log(`Generated ${n} cluster posts -> lib/cluster-data.ts`);
