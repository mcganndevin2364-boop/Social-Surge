export interface UseCase {
  slug: string;
  title: string;
  who: string;
  pain: string;
  how: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const USE_CASES: UseCase[] = [
  {
    slug: "creators",
    title: "PostPulse for creators",
    who: "Solo creators, influencers, and newsletters",
    pain: "You publish constantly but only a fraction lands. You don't have a social team — you are the team.",
    how: [
      "Score every draft in seconds so the weak ones never go out",
      "Get a platform-perfect rewrite for each network from one idea",
      "Use the shareable scorecard as proof of your growth craft",
    ],
    ctaLabel: "Optimize your next post",
    ctaHref: "/studio",
  },
  {
    slug: "agencies",
    title: "PostPulse for agencies",
    who: "Social agencies and freelancers managing client accounts",
    pain: "Clients want to know a post will perform before you bill them for it. Manual auditing doesn't scale.",
    how: [
      "Run a score on every client draft in your workflow",
      "Hand over branded /r/ scorecards as client deliverables",
      "On Team: brand voice presets, approvals, and PDF reports",
    ],
    ctaLabel: "See the Team plan",
    ctaHref: "/pricing",
  },
  {
    slug: "founders",
    title: "PostPulse for founders",
    who: "Founders and small teams doing their own marketing",
    pain: "You're the head of social whether you like it or not, and your time is expensive.",
    how: [
      "Turn a rough thought into a polished, high-scoring post fast",
      "Keep one consistent voice across every network",
      "Stop guessing — get a prediction before you publish",
    ],
    ctaLabel: "Try it free",
    ctaHref: "/studio",
  },
  {
    slug: "ecommerce",
    title: "PostPulse for ecommerce",
    who: "DTC brands and online stores",
    pain: "Promo posts blend into the feed and discount codes go unnoticed.",
    how: [
      "Score product and sale posts for hook and CTA strength",
      "Rewrite the same offer for IG, TikTok, and X without losing the deal",
      "Audit creative so the product is the hero, not an afterthought",
    ],
    ctaLabel: "Lift your next drop",
    ctaHref: "/studio",
  },
  {
    slug: "coaches",
    title: "PostPulse for coaches & consultants",
    who: "Coaches, consultants, and personal brands",
    pain: "Your expertise is gold but your posts read like a brochure nobody reads.",
    how: [
      "Make each post lead with a hook that earns the scroll",
      "Add a clear CTA that turns readers into DMs and calls",
      "Build a library of scorecards that prove your POV",
    ],
    ctaLabel: "Sharpen your voice",
    ctaHref: "/studio",
  },
  {
    slug: "nonprofits",
    title: "PostPulse for nonprofits",
    who: "Nonprofits and mission-driven teams",
    pain: "Small comms budgets mean every post has to earn attention and donations.",
    how: [
      "Free tier covers 25 analyses a month, forever",
      "Make appeals clearer and more shareable",
      "Share scorecards to show impact and rally supporters",
    ],
    ctaLabel: "Start free",
    ctaHref: "/studio",
  },
];

export function getUseCase(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}
