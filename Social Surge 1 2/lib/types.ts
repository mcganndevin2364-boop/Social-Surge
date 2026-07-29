export interface SubScore {
  key: string;
  label: string;
  score: number; // 0-100
  note: string;
}

export interface PlatformRewrite {
  platform: string;
  text: string;
  tips: string[];
}

export interface AnalysisResult {
  id: string;
  shareSlug: string;
  userId: string | null;
  inputText: string;
  platform: string;
  imagePresent: boolean;
  score: number; // 0-100 overall
  grade: string; // A+, A, B...
  verdict: string;
  subscores: SubScore[];
  optimized: string; // single best rewrite
  platformRewrites: PlatformRewrite[];
  hashtags: string[];
  bestTime: string;
  tone: string;
  readability: number; // flesch-ish 0-100
  checklist: { label: string; pass: boolean }[];
  suggestions: string[];
  createdAt: string; // ISO
  engine: "llm" | "heuristic";
}

export interface UserRecord {
  id: string;
  email: string;
  name?: string;
  passwordHash?: string; // for email auth
  googleId?: string;
  plan: "free" | "pro" | "team";
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  analysesUsed: number;
  usageMonth: string; // YYYY-MM
  createdAt: string;
}

export interface SavedResult {
  id: string;
  userId: string | null;
  analysis: AnalysisResult;
  createdAt: string;
}
