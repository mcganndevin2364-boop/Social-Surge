export type PlanId = "free" | "pro" | "team";

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number;
  annual: number; // per-month equivalent when billed annually
  annualTotal: number;
  blurb: string;
  cta: string;
  highlight?: boolean;
  limits: {
    analysesPerMonth: number; // -1 = unlimited
    savedResults: number; // -1 = unlimited
    platformsPerRewrite: number; // -1 = all
    seats: number;
  };
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    annual: 0,
    annualTotal: 0,
    blurb: "Everything you need to perfect your next 25 posts — no card, forever.",
    cta: "Start free",
    limits: { analysesPerMonth: 25, savedResults: 3, platformsPerRewrite: 1, seats: 1 },
    features: [
      "25 AI post analyses / month",
      "Engagement score + 6 sub-scores",
      "One-click rewrite for 1 network",
      "Save up to 3 results",
      "Public shareable scorecard (/r/…)",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 12,
    annual: 9,
    annualTotal: 108,
    blurb: "For creators and founders who publish everywhere and want to win every time.",
    cta: "Upgrade to Pro",
    highlight: true,
    limits: { analysesPerMonth: -1, savedResults: -1, platformsPerRewrite: -1, seats: 1 },
    features: [
      "Unlimited AI analyses",
      "Unlimited saved results + history",
      "One-click rewrite for ALL 7 networks",
      "Vision audit of your image posts",
      "Best-time-to-post intelligence",
      "Leaderboard + viral share loop",
      "Export & repurpose anywhere",
      "Priority AI engine",
    ],
  },
  {
    id: "team",
    name: "Team",
    monthly: 29,
    annual: 24,
    annualTotal: 288,
    blurb: "For agencies and growth teams shipping on-brand posts at volume.",
    cta: "Upgrade to Team",
    limits: { analysesPerMonth: -1, savedResults: -1, platformsPerRewrite: -1, seats: 5 },
    features: [
      "Everything in Pro",
      "5 team seats (add more anytime)",
      "Shared workspace & brand voice presets",
      "Approval queue before publish",
      "Client-ready PDF reports",
      "Slack / webhook notifications",
    ],
  },
];

export function getPlan(id: PlanId): Plan {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}

export const PRICING_FAQ = [
  {
    q: "How is PostPulse priced differently from Buffer?",
    a: "Buffer charges per connected channel, so 10 networks can cost $50–110/month. PostPulse is flat: one price covers every network you post to. No per-channel math, no surprise bills as you grow.",
  },
  {
    q: "What counts as an 'analysis'?",
    a: "Each time you run the optimizer on a post (text + optional image) it uses one analysis. Saved drafts and re-opening a result do not. Free includes 25/month; Pro and Team are unlimited.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month (or annual for the discount) and you can cancel from the billing portal in two clicks. You keep access through the end of the paid period.",
  },
  {
    q: "Do you offer annual billing?",
    a: "Yes — annual billing saves ~25% (Pro is $9/mo billed yearly, Team is $24/mo billed yearly).",
  },
  {
    q: "Is there a free trial of paid features?",
    a: "The Free plan is genuinely useful forever (25 analyses/month). You can upgrade to Pro or Team at any time and immediately unlock unlimited analyses, all-network rewrites, and the vision audit.",
  },
];
