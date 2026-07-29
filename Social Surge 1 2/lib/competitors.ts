export interface Competitor {
  slug: string;
  name: string;
  website: string;
  oneLiner: string;
  pricingFrom: number; // USD/mo, for sorting
  pricingLabel: string;
  bestFor: string;
  theyAreStrong: string[];
  whereIWin: string[];
  compare: {
    pricing: string;
    freePlan: string;
    prediction: string;
    vision: string;
    rewrite: string;
    scorecard: string;
    setup: string;
  };
  faqs: { q: string; a: string }[];
}

export const COMPETITORS: Competitor[] = [
  {
    slug: "hootsuite",
    name: "Hootsuite",
    website: "https://hootsuite.com",
    oneLiner: "Social media management, scheduling & listening at enterprise scale.",
    pricingFrom: 99,
    pricingLabel: "from $99/mo (Standard)",
    bestFor: "Large organizations needing listening and bulk scheduling.",
    theyAreStrong: [
      "Deep social listening (via Talkwalker)",
      "Bulk CSV scheduling at scale",
      "Huge third-party integration marketplace",
      "Enterprise governance and roles",
    ],
    whereIWin: [
      "Predictive engagement score before you post",
      "Flat pricing — no per-seat or per-channel climb",
      "Instant vision audit of your image posts",
      "A shareable scorecard that markets itself",
    ],
    compare: {
      pricing: "Per-seat, $99+ /mo",
      freePlan: "No (trial only)",
      prediction: "No — measures after posting",
      vision: "No",
      rewrite: "Limited AI writing",
      scorecard: "No",
      setup: "Dashboard tour",
    },
    faqs: [
      { q: "Is PostPulse a Hootsuite alternative?", a: "Yes. If you mainly need to know which posts will land and get a publish-ready rewrite fast, PostPulse replaces the parts of Hootsuite most teams use — without the enterprise price tag or setup overhead." },
      { q: "How does pricing compare to Hootsuite?", a: "Hootsuite starts around $99/seat/mo. PostPulse Pro is $12/mo flat and covers every network. You can run a 10-network stack on PostPulse for roughly one Hootsuite seat." },
      { q: "Does PostPulse have social listening?", a: "PostPulse focuses on pre-publish optimization: scoring, rewriting, and visual auditing. For ongoing brand monitoring you'd pair it with a listening tool — but most creators get more leverage fixing posts before they go live." },
    ],
  },
  {
    slug: "sprout-social",
    name: "Sprout Social",
    website: "https://sproutsocial.com",
    oneLiner: "Insights-first social management with a best-in-class Smart Inbox.",
    pricingFrom: 199,
    pricingLabel: "from $199/user/mo",
    bestFor: "Mid-market & enterprise teams wanting reporting and CRM.",
    theyAreStrong: [
      "Best-in-class analytics and reporting",
      "Smart Inbox unified engagement",
      "Social CRM and tagging",
      "Strong onboarding and support",
    ],
    whereIWin: [
      "About 1/16th the entry price",
      "Predicts performance instead of only measuring it",
      "No per-seat pricing for small teams",
      "Scores a post in seconds, not a dashboard tour",
    ],
    compare: {
      pricing: "Per-user, $199+ /mo",
      freePlan: "No (30-day trial)",
      prediction: "No — reporting is post-hoc",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Onboarding + demo",
    },
    faqs: [
      { q: "Is PostPulse a Sprout Social alternative?", a: "For small and mid-size teams, yes. Sprout is excellent but starts at $199/user/mo. PostPulse gives you predictive scoring and rewrites for $12/mo flat." },
      { q: "When would I still pick Sprout Social?", a: "If you need deep CRM-level social listening and enterprise governance across dozens of seats, Sprout remains a fit. PostPulse is built for speed and pre-publish prediction." },
      { q: "Can I export PostPulse results into Sprout reports?", a: "Yes — every analysis is downloadable as an image or copyable text, so you can drop your optimized posts and scores into any reporting workflow." },
    ],
  },
  {
    slug: "later",
    name: "Later",
    website: "https://later.com",
    oneLiner: "Visual planner for Instagram, TikTok and link-in-bio.",
    pricingFrom: 17,
    pricingLabel: "from ~$17/mo",
    bestFor: "Visual-first creators and brands.",
    theyAreStrong: [
      "Drag-and-drop visual planner",
      "Link-in-bio (Linktree-style)",
      "TikTok and Instagram workflow",
      "UGC and creator tools",
    ],
    whereIWin: [
      "Network-agnostic scoring (not just visual)",
      "Engagement prediction, not just scheduling",
      "Vision audit of any image",
      "One flat price covers all networks",
    ],
    compare: {
      pricing: "Per-user, ~$17+ /mo",
      freePlan: "Yes (1 profile)",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Visual calendar",
    },
    faqs: [
      { q: "Is PostPulse a Later alternative?", a: "If your goal is to plan a grid, Later wins. If your goal is to make each post actually perform, PostPulse predicts the score and rewrites it for any network — including Instagram and TikTok." },
      { q: "Does PostPulse do visual planning?", a: "PostPulse audits your image for visual fit, contrast, and clarity, then tells you how it'll land. It complements a planner rather than replacing drag-and-drop calendars." },
      { q: "Can I use PostPulse with Later?", a: "Absolutely — optimize and score in PostPulse, then schedule the winning draft in Later." },
    ],
  },
  {
    slug: "loomly",
    name: "Loomly",
    website: "https://loomly.com",
    oneLiner: "Brand-focused content calendar with built-in post ideas.",
    pricingFrom: 26,
    pricingLabel: "from ~$26/mo (billed annually)",
    bestFor: "Teams wanting guidance and approval workflows.",
    theyAreStrong: [
      "Post ideas and optimization tips",
      "Brand guidelines enforcement",
      "Approval workflows",
      "Multi-account calendar",
    ],
    whereIWin: [
      "AI score tells you IF it'll land",
      "One-click rewrite for every network",
      "Vision audit of your creative",
      "A generous free tier (25/mo vs a trial)",
    ],
    compare: {
      pricing: "Per-user, ~$26+ /mo",
      freePlan: "14-day trial",
      prediction: "Tips only, no score",
      vision: "No",
      rewrite: "Ideas, not full rewrite",
      scorecard: "No",
      setup: "Calendar setup",
    },
    faqs: [
      { q: "Is PostPulse a Loomly alternative?", a: "Yes for the optimization half. Loomly gives ideas; PostPulse gives a predicted score and a finished rewrite you can publish immediately." },
      { q: "Does PostPulse have approvals?", a: "Approvals are part of the Team plan, including a queue before anything publishes." },
      { q: "Which is better for a small team?", a: "If you want guidance without a per-seat bill, PostPulse Pro at $12/mo covers unlimited analyses and all networks." },
    ],
  },
  {
    slug: "socialbee",
    name: "SocialBee",
    website: "https://socialbee.com",
    oneLiner: "Category-based queues and evergreen recycling.",
    pricingFrom: 29,
    pricingLabel: "from $29/mo",
    bestFor: "SMBs and agencies automating evergreen content.",
    theyAreStrong: [
      "Content category queues",
      "Evergreen recycling",
      "Affordable flat pricing",
      "AI copilot",
    ],
    whereIWin: [
      "Predictive scoring on every post",
      "Vision audit of visuals",
      "Multi-network rewrite in one click",
      "Shareable scorecards for clients",
    ],
    compare: {
      pricing: "Flat, $29+ /mo",
      freePlan: "14-day trial",
      prediction: "No",
      vision: "No",
      rewrite: "AI copilot",
      scorecard: "No",
      setup: "Category setup",
    },
    faqs: [
      { q: "Is PostPulse a SocialBee alternative?", a: "If your priority is recycling evergreen content, SocialBee is strong. If it's making each post perform better, PostPulse's score + rewrite is the difference." },
      { q: "Can PostPulse recycle content?", a: "You can save and re-optimize any result anytime, and the shareable /r/ cards keep performing long after you publish." },
      { q: "How is pricing different?", a: "Both are flat, but PostPulse adds predictive scoring and a vision audit at a lower entry price." },
    ],
  },
  {
    slug: "met-edgar",
    name: "MeetEdgar",
    website: "https://meetedgar.com",
    oneLiner: "Automated evergreen content library that recycles for you.",
    pricingFrom: 29,
    pricingLabel: "from $29/mo",
    bestFor: "Solo pros and bloggers automating recycling.",
    theyAreStrong: [
      "Set-and-forget recycling",
      "Simple category library",
      "Time-saving for solo creators",
      "Flat price",
    ],
    whereIWin: [
      "Tells you how each post will perform",
      "Improves the content, not just recycles it",
      "Vision and multi-network rewrite",
      "Free plan to start today",
    ],
    compare: {
      pricing: "Flat, $29/mo",
      freePlan: "No",
      prediction: "No",
      vision: "No",
      rewrite: "No",
      scorecard: "No",
      setup: "Library import",
    },
    faqs: [
      { q: "Is PostPulse a MeetEdgar alternative?", a: "MeetEdgar is great at recycling; PostPulse is great at perfecting. Run your evergreen library through PostPulse first to lift the performance of everything you recycle." },
      { q: "Do I need to import a library?", a: "No. Paste a post, get a score and rewrite in seconds. No setup required." },
      { q: "Is there a free plan?", a: "Yes — 25 analyses/month free, forever." },
    ],
  },
  {
    slug: "sendible",
    name: "Sendible",
    website: "https://sendible.com",
    oneLiner: "Agency-focused multi-brand management and white-label.",
    pricingFrom: 25,
    pricingLabel: "from $25/mo",
    bestFor: "Agencies and client reporting.",
    theyAreStrong: [
      "White-label reports",
      "Client dashboards",
      "Multi-brand calendars",
      "Priority support tiers",
    ],
    whereIWin: [
      "Predictive scoring beats manual reporting",
      "Vision audit of client creative",
      "One-click rewrite per platform",
      "Flat pricing, no per-client markup",
    ],
    compare: {
      pricing: "Per-plan, $25+ /mo",
      freePlan: "14-day trial",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "Yes (reports)",
      setup: "Client setup",
    },
    faqs: [
      { q: "Is PostPulse a Sendible alternative?", a: "For agencies wanting white-label reporting, Sendible fits. PostPulse adds predictive scoring and visual audits you can hand clients as shareable scorecards." },
      { q: "Can I white-label PostPulse?", a: "Client-ready PDF reports and branded /r/ scorecards are on the Team plan." },
      { q: "Which is cheaper for 10 clients?", a: "PostPulse Team ($29/mo) covers unlimited analyses and 5 seats; Sendible scales per plan tier as you add clients." },
    ],
  },
  {
    slug: "agorapulse",
    name: "Agorapulse",
    website: "https://agorapulse.com",
    oneLiner: "Social inbox, benchmarking and team workflows.",
    pricingFrom: 79,
    pricingLabel: "from $79/mo",
    bestFor: "Growing teams needing inbox and benchmarks.",
    theyAreStrong: [
      "Unified social inbox",
      "Competitive benchmarks",
      "Saved replies and CRM",
      "Polished UX",
    ],
    whereIWin: [
      "About 1/6th the entry price",
      "Predicts performance pre-publish",
      "Vision audit and shareable cards",
      "No per-seat penalty for small teams",
    ],
    compare: {
      pricing: "Per-user, $79+ /mo",
      freePlan: "Free plan available",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Inbox setup",
    },
    faqs: [
      { q: "Is PostPulse an Agorapulse alternative?", a: "If you need a unified inbox and benchmarks, Agorapulse is solid. PostPulse is the lower-cost option focused on pre-publish prediction and rewrites." },
      { q: "Does PostPulse have an inbox?", a: "Engagement monitoring is on the roadmap; today PostPulse optimizes the post itself, which is where most reach is won or lost." },
      { q: "How does the price compare?", a: "Agorapulse starts near $79/user/mo; PostPulse Pro is $12/mo flat." },
    ],
  },
  {
    slug: "coschedule",
    name: "CoSchedule",
    website: "https://coschedule.com",
    oneLiner: "Unified marketing calendar for blogs, email and social.",
    pricingFrom: 19,
    pricingLabel: "from ~$19/mo (Marketing Calendar)",
    bestFor: "Marketing teams unifying campaigns.",
    theyAreStrong: [
      "Drag-and-drop marketing calendar",
      "Blog + email + social in one",
      "AI writing",
      "Project management",
    ],
    whereIWin: [
      "Focused on post performance prediction",
      "Faster, lighter, no learning curve",
      "Vision audit of visuals",
      "Flat price across all networks",
    ],
    compare: {
      pricing: "Per-user, ~$19+ /mo",
      freePlan: "Free plan (1 profile)",
      prediction: "No",
      vision: "No",
      rewrite: "AI writing",
      scorecard: "No",
      setup: "Calendar import",
    },
    faqs: [
      { q: "Is PostPulse a CoSchedule alternative?", a: "CoSchedule unifies your whole marketing calendar; PostPulse makes each social post perform. Many teams use both — plan in CoSchedule, perfect in PostPulse." },
      { q: "Does PostPulse replace my calendar?", a: "No, and it doesn't try to. It slots in right before publish to maximize the post." },
      { q: "Which is better for a solo marketer?", a: "PostPulse is faster to adopt and cheaper to start, with predictive scoring out of the box." },
    ],
  },
  {
    slug: "publer",
    name: "Publer",
    website: "https://publer.io",
    oneLiner: "Flexible scheduler with link-in-bio and long history.",
    pricingFrom: 10,
    pricingLabel: "from ~$10/mo",
    bestFor: "Small teams wanting granular control.",
    theyAreStrong: [
      "Pay-by-accounts flexibility",
      "Link-in-bio",
      "Long post history",
      "Bulk and CSV import",
    ],
    whereIWin: [
      "Predictive score before publishing",
      "Vision audit of images",
      "One-click rewrite for 7 networks",
      "Free tier with real value",
    ],
    compare: {
      pricing: "Per-account, ~$10+ /mo",
      freePlan: "Yes (3 profiles)",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Quick",
    },
    faqs: [
      { q: "Is PostPulse a Publer alternative?", a: "Publer is a flexible scheduler; PostPulse is a predictor and optimizer. Use PostPulse to score and rewrite, then schedule in Publer." },
      { q: "Does PostPulse keep long history?", a: "Pro and Team keep unlimited saved results and history." },
      { q: "Is PostPulse cheaper?", a: "Entry is free (25/mo) and Pro is $12/mo flat for all networks." },
    ],
  },
  {
    slug: "metricool",
    name: "Metricool",
    website: "https://metricool.com",
    oneLiner: "Analytics-first scheduling with ad and web data.",
    pricingFrom: 0,
    pricingLabel: "Free tier + from $25/mo",
    bestFor: "Data-focused teams and agencies.",
    theyAreStrong: [
      "Strong analytics and Looker connector",
      "Ad performance analytics",
      "Competitor tracking",
      "Free tier (20 posts/mo)",
    ],
    whereIWin: [
      "Predicts engagement, not just reports it",
      "Vision audit of creative",
      "Multi-network rewrite",
      "Shareable scorecards for clients",
    ],
    compare: {
      pricing: "Freemium, $25+ /mo",
      freePlan: "Yes (20 posts/mo)",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Quick",
    },
    faqs: [
      { q: "Is PostPulse a Metricool alternative?", a: "Metricool is analytics-first; PostPulse is optimization-first. Pair Metricool's reporting with PostPulse's pre-publish scoring." },
      { q: "Does PostPulse have analytics?", a: "PostPulse scores each post on engagement, readability, hashtags and visual fit — the leading indicators of performance." },
      { q: "Free tier comparison?", a: "Metricool free allows 20 posts/mo; PostPulse free allows 25 analyses/mo with full scoring." },
    ],
  },
  {
    slug: "zoho-social",
    name: "Zoho Social",
    website: "https://zoho.com/social",
    oneLiner: "Social management inside the Zoho business suite.",
    pricingFrom: 10,
    pricingLabel: "from $10/mo",
    bestFor: "Zoho ecosystem users and agencies.",
    theyAreStrong: [
      "Zoho CRM and Desk integration",
      "SmartQ best-time posting",
      "Budget-friendly",
      "Agency bundles",
    ],
    whereIWin: [
      "Predictive scoring independent of Zoho",
      "Vision audit of images",
      "One-click rewrite for any network",
      "No suite lock-in",
    ],
    compare: {
      pricing: "Flat, $10+ /mo",
      freePlan: "Free plan available",
      prediction: "No",
      vision: "No",
      rewrite: "Limited",
      scorecard: "No",
      setup: "Zoho connect",
    },
    faqs: [
      { q: "Is PostPulse a Zoho Social alternative?", a: "If you live in Zoho CRM, Zoho Social is convenient. PostPulse is suite-agnostic and adds predictive scoring and a vision audit." },
      { q: "Does PostPulse integrate with Zoho?", a: "You can export optimized posts and scores anywhere; native Zoho sync is on the roadmap." },
      { q: "Which is cheaper?", a: "Zoho Social starts at $10/mo; PostPulse free covers 25 analyses/mo, Pro is $12/mo for all networks." },
    ],
  },
];

export function getCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}

export const POSTPULSE_COMPARE = {
  pricing: "Flat — all networks",
  freePlan: "Yes — 25/mo, forever",
  prediction: "Yes — before you publish",
  vision: "Yes — image audit",
  rewrite: "All 7 networks, 1 click",
  scorecard: "Yes — branded /r/ card",
  setup: "Under 30 seconds",
};

export const COMPARISON_DIMENSIONS: { key: keyof typeof POSTPULSE_COMPARE; label: string }[] = [
  { key: "pricing", label: "Pricing model" },
  { key: "freePlan", label: "Free plan" },
  { key: "prediction", label: "Engagement prediction" },
  { key: "vision", label: "Vision / image audit" },
  { key: "rewrite", label: "Multi-network rewrite" },
  { key: "scorecard", label: "Shareable scorecard" },
  { key: "setup", label: "Time to first result" },
];
