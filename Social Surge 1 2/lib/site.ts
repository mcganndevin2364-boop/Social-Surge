export const SITE = {
  name: "PostPulse",
  shortName: "PostPulse",
  domain: "postpulse.ai",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "See your post's score before you hit publish.",
  pitch:
    "PostPulse is the AI social post optimizer that scores, predicts, and perfects every post before you publish — then hands you a one-click rewrite for any network and a shareable scorecard that markets itself.",
  description:
    "PostPulse scores your social posts on engagement, readability, hashtags and visual fit before you hit publish. Get a one-click multi-platform rewrite, a vision audit of your image, and a branded shareable scorecard.",
  twitter: "@postpulse",
  email: "hello@postpulse.ai",
  founder: "Maya Okonkwo",
  founded: 2025,
  locale: "en_US",
  themeColor: "#0B0E14",
  social: {
    x: "https://x.com/postpulse",
    linkedin: "https://www.linkedin.com/company/postpulse",
    youtube: "https://www.youtube.com/@postpulse",
    instagram: "https://www.instagram.com/postpulse",
  },
} as const;

export const NAV = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Compare", href: "/compare" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export const PLATFORMS = [
  { id: "x", label: "X (Twitter)", charLimit: 280, emoji: "𝕏", color: "#0B0E14" },
  { id: "instagram", label: "Instagram", charLimit: 2200, emoji: "📷", color: "#E1306C" },
  { id: "linkedin", label: "LinkedIn", charLimit: 3000, emoji: "💼", color: "#0A66C2" },
  { id: "facebook", label: "Facebook", charLimit: 63206, emoji: "👍", color: "#1877F2" },
  { id: "tiktok", label: "TikTok", charLimit: 2200, emoji: "🎵", color: "#000000" },
  { id: "threads", label: "Threads", charLimit: 500, emoji: "🧵", color: "#0B0E14" },
  { id: "bluesky", label: "Bluesky", charLimit: 300, emoji: "🦋", color: "#1185FE" },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]["id"];
