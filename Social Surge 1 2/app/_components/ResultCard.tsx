"use client";

import type { AnalysisResult } from "@/lib/types";
import { PLATFORMS } from "@/lib/site";

function scoreClass(score: number) {
  if (score >= 80) return "bg-volt text-ink";
  if (score >= 65) return "bg-azure text-white";
  if (score >= 50) return "bg-magma text-white";
  return "bg-ink text-white";
}
function platformLabel(id: string) { return PLATFORMS.find((p) => p.id === id)?.label ?? id; }

export function ResultCard({ result, shareUrl }: { result: AnalysisResult; shareUrl?: string }) {
  return (
    <article className="card overflow-hidden p-0">
      <div className="bg-ink p-6 text-white sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-white/50">PostPulse scorecard</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{result.grade} performance prediction</h2><p className="mt-2 text-white/70">{platformLabel(result.platform)} · {result.tone} tone · {result.engine === "llm" ? "AI enhanced" : "heuristic engine"}</p></div>
          <div className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-full text-4xl font-black shadow-glow ${scoreClass(result.score)}`}>{result.score}</div>
        </div>
        <p className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/82">{result.verdict}</p>
      </div>
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Subscores</h3><div className="mt-4 space-y-4">{result.subscores.map((sub) => <div key={sub.key}><div className="flex items-center justify-between gap-4 text-sm font-bold"><span>{sub.label}</span><span>{sub.score}/100</span></div><div className="mt-2 h-2 rounded-full bg-paper-300"><div className="h-full rounded-full bg-ink" style={{ width: `${Math.max(5, Math.min(100, sub.score))}%` }} /></div><p className="mt-2 text-sm leading-6 text-ink/62">{sub.note}</p></div>)}</div></section>
        <section className="space-y-6"><div className="rounded-3xl border border-ink/10 bg-paper-100 p-5"><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Optimized post</h3><p className="mt-4 whitespace-pre-wrap text-base leading-7 text-ink/82">{result.optimized}</p></div><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-ink p-5 text-white"><p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">Best time</p><p className="mt-2 text-sm font-semibold leading-6">{result.bestTime}</p></div><div className="rounded-2xl bg-volt p-5 text-ink"><p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/50">Hashtags</p><p className="mt-2 text-sm font-black leading-6">{result.hashtags.join(" ")}</p></div></div><div><h3 className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Fix list</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-ink/70">{result.suggestions.map((s, i) => <li key={i}>• {s}</li>)}</ul></div>{shareUrl ? <a className="btn-secondary w-full" href={shareUrl}>Open shareable scorecard →</a> : null}</section>
      </div>
    </article>
  );
}
