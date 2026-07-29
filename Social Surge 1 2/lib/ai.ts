import type { AnalysisResult, SubScore, PlatformRewrite } from "./types";

/* ───────────────────────── helpers ───────────────────────── */

const STOPWORDS = new Set(
  "the a an and or but if then of to in on at for with without is are was were be been being this that these those it its as by from we you your our i my me they them he she his her not no so just can will would should could do does did has have had about into over under more most very really also too only own same".split(
    " "
  )
);

const POWER_WORDS = [
  "secret", "truth", "reason", "mistake", "hack", "proven", "ultimate", "avoid",
  "stop", "never", "always", "reveal", "behind", "exact", "science", "myth",
  "myths", "unlock", "boost", "double", "insider", "controversial", "shocking",
];

const CTA_VERBS = [
  "comment", "share", "follow", "subscribe", "book", "click", "dm", "message",
  "save", "tag", "reply", "sign", "join", "download", "try", "start", "read",
  "watch", "listen", "grab", "get", "learn",
];

const TONE_MAP: { tone: string; words: string[] }[] = [
  { tone: "Inspirational", words: ["dream", "believe", "inspire", "motivate", "growth", "win", "achieve", "better", "possible", "purpose"] },
  { tone: "Educational", words: ["how", "why", "guide", "tip", "learn", "step", "strategy", "framework", "data", "research", "study", "explained"] },
  { tone: "Conversational", words: ["honestly", "real", "tbh", "actually", "chat", "hey", "thoughts", "opinion", "feel", "love", "hate"] },
  { tone: "Promotional", words: ["buy", "sale", "offer", "discount", "launch", "free", "deal", "limited", "now", "shop", "save", "bonus"] },
];

const BEST_TIME: Record<string, string> = {
  x: "Tue–Thu, 9–11am & 6–8pm (your audience's timezone)",
  instagram: "Wed & Fri, 11am & 7pm; Reels perform best 9–11pm",
  linkedin: "Tue–Thu, 8–10am (avoid weekends)",
  facebook: "Tue & Thu, 9am & 1–3pm",
  tiktok: "Tue–Wed, 7–10am & 7–11pm",
  threads: "Mon–Fri, 10am–noon",
  bluesky: "Tue–Thu, 9–11am",
};

interface PCfg {
  idealMin: number;
  idealMax: number;
  hashMin: number;
  hashMax: number;
  lineBreak: boolean;
  professional: boolean;
}
const PLAT: Record<string, PCfg> = {
  x: { idealMin: 30, idealMax: 240, hashMin: 1, hashMax: 3, lineBreak: false, professional: false },
  instagram: { idealMin: 80, idealMax: 1400, hashMin: 5, hashMax: 12, lineBreak: true, professional: false },
  linkedin: { idealMin: 120, idealMax: 1900, hashMin: 3, hashMax: 6, lineBreak: true, professional: true },
  facebook: { idealMin: 80, idealMax: 1200, hashMin: 1, hashMax: 4, lineBreak: true, professional: false },
  tiktok: { idealMin: 40, idealMax: 300, hashMin: 3, hashMax: 8, lineBreak: true, professional: false },
  threads: { idealMin: 20, idealMax: 420, hashMin: 1, hashMax: 3, lineBreak: false, professional: false },
  bluesky: { idealMin: 20, idealMax: 280, hashMin: 1, hashMax: 3, lineBreak: false, professional: false },
};

function syllables(w: string): number {
  w = w.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const m = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
}

function flesch(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (words.length === 0 || sentences.length === 0) return 60;
  const wps = words.length / sentences.length;
  const spw = words.reduce((a, w) => a + syllables(w), 0) / words.length;
  const ease = 206.835 - 1.015 * wps - 84.6 * spw;
  return Math.max(0, Math.min(100, Math.round(ease)));
}

function hashtagCount(text: string): number {
  return (text.match(/#\w+/g) || []).length;
}
function emojiCount(text: string): number {
  return (text.match(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu) || []).length;
}
function extractKeywords(text: string, n = 4): string[] {
  const words = text
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#@]\w+/g, " ")
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
  const freq: Record<string, number> = {};
  for (const w of words) freq[w] = (freq[w] || 0) + 1;
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([w]) => w);
}

function shareSlug(): string {
  return Math.random().toString(36).slice(2, 10);
}

/* ───────────────────────── scoring ───────────────────────── */

function scoreHook(text: string): { score: number; note: string } {
  const firstSentence =
    text.split(/[.!?\n]/)[0]?.slice(0, 180).toLowerCase() || "";
  let s = 18;
  const notes: string[] = [];
  if (/\b(how|why|what|when|which|who|do|does|did|can|should|will|would)\b/.test(firstSentence)) {
    s += 22;
    notes.push("opens with a question");
  }
  if (/\d/.test(firstSentence)) {
    s += 14;
    notes.push("leads with a number");
  }
  if (POWER_WORDS.some((w) => firstSentence.includes(w))) {
    s += 18;
    notes.push("uses a power word");
  }
  if (emojiCount(firstSentence) > 0) {
    s += 12;
    notes.push("visual hook with emoji");
  }
  if (firstSentence.startsWith("@")) {
    s -= 12;
  }
  if (firstSentence.length < 12) s -= 8;
  if (firstSentence.length >= 12 && firstSentence.length <= 160) s += 8;
  s = Math.max(8, Math.min(100, s));
  const note =
    notes.length > 0
      ? `Strong opener — ${notes.join(", ")}.`
      : "Your first line is flat. Lead with a question, number, or bold claim.";
  return { score: s, note };
}

function scoreClarity(text: string): { score: number; note: string; readability: number } {
  const ease = flesch(text);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim());
  const avgWords =
    sentences.length > 0
      ? text.trim().split(/\s+/).length / sentences.length
      : 999;
  let s = Math.round(ease * 0.7);
  const notes: string[] = [];
  if (avgWords > 30) {
    s -= 22;
    notes.push("long, dense sentences");
  } else if (avgWords > 22) {
    s -= 10;
    notes.push("somewhat dense");
  } else {
    notes.push("good rhythm");
  }
  if (/(^|\s)[A-Z]{4,}(\s|$)/.test(text)) {
    s -= 10;
    notes.push("excessive caps reads as shouting");
  }
  s = Math.max(10, Math.min(100, s));
  const note =
    notes.length >= 1
      ? `Readability ${ease}/100. ${notes.join(", ")}.`
      : `Readability ${ease}/100 — clear and easy to scan.`;
  return { score: s, note, readability: ease };
}

function scoreCTA(text: string): { score: number; note: string } {
  const lower = text.toLowerCase();
  const hasVerb = CTA_VERBS.some((v) => lower.includes(v));
  const hasLink = /https?:\/\//.test(text) || lower.includes("link in bio") || lower.includes("linktree");
  let s = 8;
  const notes: string[] = [];
  if (hasVerb) {
    s += 55;
    notes.push("clear action verb");
  }
  if (hasLink) {
    s += 12;
    notes.push("points to a destination");
  }
  const q = (lower.match(/\b(comment|share|follow|save|tag|dm|reply)\b/g) || []).length;
  if (q >= 1) notes.push("invites engagement");
  s = Math.max(8, Math.min(100, s));
  const note = hasVerb
    ? `Strong CTA — tells the reader exactly what to do.`
    : "No clear call-to-action. Tell people to comment, save, share, or click.";
  return { score: s, note };
}

function scoreHashtags(text: string, platform: string): { score: number; note: string } {
  const cfg = PLAT[platform];
  const c = hashtagCount(text);
  let s: number;
  let note: string;
  if (c === 0) {
    s = 30;
    note = `No hashtags. ${cfg.hashMin}–${cfg.hashMax} relevant tags widen reach on ${labelOf(platform)}.`;
  } else if (c < cfg.hashMin) {
    s = 55;
    note = `Only ${c} hashtag(s). Add a few more relevant ones.`;
  } else if (c <= cfg.hashMax) {
    s = 100;
    note = `Hashtag count (${c}) is in the sweet spot for ${labelOf(platform)}.`;
  } else {
    s = 45;
    note = `${c} hashtags is over-stuffed and can look spammy. Trim to ${cfg.hashMax}.`;
  }
  return { score: s, note };
}

function scoreVisual(imagePresent: boolean, text: string): { score: number; note: string } {
  if (imagePresent) {
    return {
      score: 88,
      note: "Visual attached — the AI engine audits contrast, focal subject, and text overlay on upload.",
    };
  }
  return {
    score: 38,
    note: "No visual. Posts with an image or video earn significantly more reach — add one.",
  };
}

function scorePlatform(text: string, platform: string): { score: number; note: string } {
  const cfg = PLAT[platform];
  const chars = text.length;
  const limit = charsLimit(platform);
  let s: number;
  let note: string;
  if (chars > limit) {
    s = 5;
    note = `Over the ${limit}-character hard limit for ${labelOf(platform)} — it won't publish as written.`;
  } else if (chars < cfg.idealMin) {
    s = Math.round(45 + (chars / cfg.idealMin) * 50);
    note = `Under-using the format — ${cfg.idealMin}+ characters tends to land better.`;
  } else if (chars <= cfg.idealMax) {
    s = 100;
    note = `Length (${chars}) fits ${labelOf(platform)} perfectly.`;
  } else {
    s = 78;
    note = `A bit long for ${labelOf(platform)} but within limits — fine if every word earns its place.`;
  }
  return { score: s, note };
}

function charsLimit(p: string): number {
  const m: Record<string, number> = {
    x: 280, instagram: 2200, linkedin: 3000, facebook: 63206,
    tiktok: 2200, threads: 500, bluesky: 300,
  };
  return m[p] ?? 2200;
}
function labelOf(p: string): string {
  const m: Record<string, string> = {
    x: "X", instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook",
    tiktok: "TikTok", threads: "Threads", bluesky: "Bluesky",
  };
  return m[p] ?? p;
}
function detectTone(text: string): string {
  const lower = text.toLowerCase();
  let best = "Conversational";
  let bestScore = 0;
  for (const t of TONE_MAP) {
    const s = t.words.filter((w) => lower.includes(w)).length;
    if (s > bestScore) {
      bestScore = s;
      best = t.tone;
    }
  }
  return best;
}

/* ───────────────────────── rewriting ───────────────────────── */

function buildHashtags(text: string, platform: string): string[] {
  const kw = extractKeywords(text, 3);
  const niche = ["socialmediamarketing", "contentstrategy", "growth", "buildinpublic", "marketingtips"];
  const tone = detectTone(text);
  const toneTag =
    tone === "Educational" ? "howto" : tone === "Promotional" ? "smallbusiness" : tone === "Inspirational" ? "motivation" : "creators";
  const set = new Set<string>([...kw, ...niche, toneTag]);
  return Array.from(set).slice(0, 12).map((t) => (t.startsWith("#") ? t : `#${t}`));
}

function rewriteFor(text: string, platform: string, hashtags: string[]): PlatformRewrite {
  const cfg = PLAT[platform];
  const base = text.replace(/#\w+/g, "").replace(/\s+/g, " ").trim();
  const kw = extractKeywords(base, 2).join(" ");
  const cta = pickCTA(platform);
  const nTags = Math.min(cfg.hashMax, Math.max(cfg.hashMin, Math.round((cfg.hashMin + cfg.hashMax) / 2)));
  const tags = hashtags.slice(0, nTags).join(" ");

  let body = base;
  if (body.length > cfg.idealMax) {
    body = body.slice(0, cfg.idealMax - 40).trim().replace(/\s+\S*$/, "") + "…";
  }
  const hook = firstLine(body);
  let out = "";
  if (cfg.professional) {
    out = `${hook}\n\n${body}\n\n${cta} ${tags}`.trim();
  } else if (cfg.lineBreak) {
    out = `${hook}\n\n${body}\n\n${cta}\n\n${tags}`.trim();
  } else {
    out = `${hook} ${body} ${cta} ${tags}`.trim();
  }
  // ensure at least one emoji on casual platforms
  if (!cfg.professional && emojiCount(out) === 0) {
    out = out.replace(hook, `${hook} ✨`);
  }
  const tips = [
    `Trim to ≤${cfg.idealMax} characters for ${labelOf(platform)}.`,
    `Use ${cfg.hashMin}–${cfg.hashMax} hashtags here.`,
    cfg.professional ? "Keep a professional, value-first tone." : "Lead with energy and one clear emoji.",
  ];
  return { platform: labelOf(platform), text: out, tips };
}

function firstLine(text: string): string {
  return text.split(/[.!?\n]/)[0]?.trim() || text;
}
function pickCTA(platform: string): string {
  const m: Record<string, string> = {
    x: "Reply with your take 👇",
    instagram: "Save this for later & follow for more 🔖",
    linkedin: "What's your experience? Comment below.",
    facebook: "Share if this helped you!",
    tiktok: "Follow for part 2 💬",
    threads: "Reply with your thoughts.",
    bluesky: "Repost if you agree.",
  };
  return m[platform] ?? "Comment below 👇";
}

/* ───────────────────────── main ───────────────────────── */

export async function analyzePost(
  inputText: string,
  platform: string,
  imagePresent: boolean
): Promise<AnalysisResult> {
  const text = (inputText || "").trim();
  const plat = PLAT[platform] ? platform : "x";

  const hook = scoreHook(text);
  const clarity = scoreClarity(text);
  const cta = scoreCTA(text);
  const hash = scoreHashtags(text, plat);
  const visual = scoreVisual(imagePresent, text);
  const platScore = scorePlatform(text, plat);

  const subscores: SubScore[] = [
    { key: "hook", label: "Hook strength", score: hook.score, note: hook.note },
    { key: "clarity", label: "Clarity & readability", score: clarity.score, note: clarity.note },
    { key: "cta", label: "Call-to-action", score: cta.score, note: cta.note },
    { key: "hashtags", label: "Hashtag strategy", score: hash.score, note: hash.note },
    { key: "visual", label: "Visual fit", score: visual.score, note: visual.note },
    { key: "platform", label: "Platform fit", score: platScore.score, note: platScore.note },
  ];

  const weights: Record<string, number> = {
    hook: 0.22, clarity: 0.18, cta: 0.15, hashtags: 0.15, visual: 0.15, platform: 0.15,
  };
  const score = Math.round(subscores.reduce((a, s) => a + s.score * (weights[s.key] || 0), 0));
  const grade = gradeFor(score);

  const hashtags = buildHashtags(text, plat);
  const platformRewrites = Object.keys(PLAT).map((p) => rewriteFor(text, p, hashtags));
  const optimized = platformRewrites.find((r) => r.platform.toLowerCase() === labelOf(plat).toLowerCase())?.text || platformRewrites[0].text;

  const checklist = [
    { label: "Strong hook in the first line", pass: hook.score >= 60 },
    { label: "Clear call-to-action", pass: cta.score >= 50 },
    { label: `Hashtags in the ${PLAT[plat].hashMin}–${PLAT[plat].hashMax} range`, pass: hash.score >= 70 },
    { label: `Length fits ${labelOf(plat)}`, pass: platScore.score >= 70 },
    { label: "Visual attached", pass: imagePresent },
    { label: "Easy to read (good rhythm)", pass: clarity.score >= 60 },
    { label: "Not a wall of text", pass: text.split(/[.!?]+/).filter(Boolean).every((s) => s.trim().split(/\s+/).length <= 28) },
  ];

  const suggestions = checklist
    .filter((c) => !c.pass)
    .map((c) => improveFor(c.label, plat, text, hashtags));
  if (suggestions.length === 0) suggestions.push("This post is in great shape. Publish it or A/B test the rewrite for a lift.");

  const weakest = [...subscores].sort((a, b) => a.score - b.score)[0];
  let verdict = `Overall ${grade} (${score}/100). `;
  if (score >= 80) verdict += `This will likely perform well. Small wins: ${weakest.label.toLowerCase()}.`;
  else verdict += `Your weakest area is ${weakest.label.toLowerCase()}. ${weakest.note}`;

  // LLM enrichment (no-op without a key)
  const enhanced = await enhanceWithLLM(text, plat, imagePresent);
  const finalOptimized = enhanced?.optimized || optimized;
  const finalVerdict = enhanced?.verdict || verdict;
  const finalSuggestions = enhanced?.suggestions?.length ? enhanced.suggestions : suggestions;

  return {
    id: crypto.randomUUID(),
    shareSlug: shareSlug(),
    userId: null,
    inputText: text,
    platform: plat,
    imagePresent,
    score,
    grade,
    verdict: finalVerdict,
    subscores,
    optimized: finalOptimized,
    platformRewrites,
    hashtags,
    bestTime: BEST_TIME[plat],
    tone: detectTone(text),
    readability: clarity.readability,
    checklist,
    suggestions: finalSuggestions,
    createdAt: new Date().toISOString(),
    engine: enhanced ? "llm" : "heuristic",
  };
}

function improveFor(label: string, plat: string, text: string, hashtags: string[]): string {
  switch (label) {
    case "Strong hook in the first line":
      return "Open with a question, a number, or a bold claim in the very first line — it's the only part many scrollers read.";
    case "Clear call-to-action":
      return "End with a specific ask: 'Comment your biggest challenge', 'Save this for later', or 'Follow for part 2'.";
    case `Hashtags in the ${PLAT[plat].hashMin}–${PLAT[plat].hashMax} range`:
      return `Add ${PLAT[plat].hashMin}–${PLAT[plat].hashMax} relevant hashtags such as ${hashtags.slice(0, 3).join(", ")}.`;
    case `Length fits ${labelOf(plat)}`:
      return `Adjust length to fit ${labelOf(plat)}'s sweet spot (${PLAT[plat].idealMin}–${PLAT[plat].idealMax} characters).`;
    case "Visual attached":
      return "Attach an image or short video — posts with visuals earn far more reach and saves.";
    case "Easy to read (good rhythm)":
      return "Break long sentences. Aim for ~15–20 words per sentence so it scans on mobile.";
    case "Not a wall of text":
      return "Split into shorter lines or bullets so it's easy to read mid-scroll.";
    default:
      return "Tighten this element to lift your score.";
  }
}

function gradeFor(s: number): string {
  if (s >= 88) return "A+";
  if (s >= 80) return "A";
  if (s >= 70) return "B";
  if (s >= 58) return "C";
  if (s >= 45) return "D";
  return "E";
}

/* ───────────────────────── optional LLM ───────────────────────── */

async function enhanceWithLLM(
  text: string,
  platform: string,
  imagePresent: boolean
): Promise<{ optimized?: string; verdict?: string; suggestions?: string[] } | null> {
  const gemini = process.env.GEMINI_API_KEY;
  const openai = process.env.OPENAI_API_KEY;
  if (!gemini && !openai) return null;
  const prompt = `You are a social media strategist. Given this draft for ${labelOf(platform)}${imagePresent ? " with an image" : ""}, return ONLY valid minified JSON:
{"optimized":"an improved single-platform post under ${PLAT[platform].idealMax} chars","verdict":"one sentence on likely performance","suggestions":["2-4 concrete improvements"]}
Draft: ${text.slice(0, 1000)}`;
  try {
    let url: string, body: any, headers: any;
    if (gemini) {
      url = `https://generativelanguage.googleapis.com/v1beta/models/${process.env.AI_MODEL || "gemini-1.5-flash"}:generateContent?key=${gemini}`;
      body = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4 } };
      headers = { "Content-Type": "application/json" };
    } else {
      url = "https://api.openai.com/v1/chat/completions";
      body = { model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], temperature: 0.4, response_format: { type: "json_object" } };
      headers = { "Content-Type": "application/json", Authorization: `Bearer ${openai}` };
    }
    const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    const data = await res.json();
    const raw = gemini ? data?.candidates?.[0]?.content?.parts?.[0]?.text : data?.choices?.[0]?.message?.content;
    if (!raw) return null;
    const json = JSON.parse(raw.replace(/```json|```/g, "").trim());
    return json;
  } catch {
    return null;
  }
}
