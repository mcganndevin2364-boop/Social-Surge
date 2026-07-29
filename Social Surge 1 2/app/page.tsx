import Link from "next/link";
import { SectionHeading } from "./_components/SectionHeading";
import { PLANS } from "@/lib/pricing";
import { PLATFORMS, SITE } from "@/lib/site";
import { getHandPosts } from "@/lib/blog";

const proof = ["1,240 scorecards shared", "7 networks optimized", "25 free analyses / month", "30 sec to first score"];
const features = [
  ["Predictive score", "A 0–100 engagement forecast built from hook strength, clarity, CTA, hashtags, visual fit, and platform fit."],
  ["One-click rewrites", "Turn one rough draft into polished versions for X, Instagram, LinkedIn, Facebook, TikTok, Threads, and Bluesky."],
  ["Shareable scorecards", "Every analysis gets a branded /r/ page so your best posts become proof and acquisition loops."],
];

export default function HomePage() {
  const posts = getHandPosts().slice(0, 3);
  const pro = PLANS.find((p) => p.id === "pro")!;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 -z-10 bg-grid-ink bg-[length:34px_34px]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-volt/20 blur-3xl" />
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div className="animate-fade-up">
            <span className="eyebrow border-white/15 bg-white/10 text-white/75">AI social post optimizer</span>
            <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">See your post's score before you hit publish.</h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-white/72">{SITE.pitch}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/studio" className="btn-volt">Optimize a post free</Link><Link href="/features" className="btn-secondary border-white/15 bg-white/10 text-white hover:bg-white/15">See how it works</Link></div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{proof.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-bold text-white/80">{item}</div>)}</div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-lift backdrop-blur animate-fade-up [animation-delay:160ms]"><div className="rounded-[1.5rem] bg-paper p-5 text-ink"><div className="flex items-center justify-between border-b border-ink/10 pb-4"><div><p className="text-xs font-black uppercase tracking-[0.18em] text-ink/45">Live score preview</p><p className="mt-1 font-black">Founder launch post</p></div><div className="flex h-20 w-20 items-center justify-center rounded-full bg-volt text-3xl font-black shadow-glow">91</div></div><div className="mt-5 space-y-3">{[["Hook", 94], ["Clarity", 88], ["CTA", 91], ["Platform fit", 93]].map(([label, score]) => <div key={label as string}><div className="flex justify-between text-sm font-bold"><span>{label}</span><span>{score}/100</span></div><div className="mt-2 h-2 rounded-full bg-paper-300"><div className="h-2 rounded-full bg-ink" style={{ width: `${score}%` }} /></div></div>)}</div><div className="mt-5 rounded-2xl bg-ink p-4 text-white"><p className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Optimized rewrite</p><p className="mt-3 whitespace-pre-line text-sm leading-6 text-white/82">What if your next launch post came with a performance forecast?{`\n\n`}Paste a draft. Pick a network. Get the hook, CTA, hashtags, and rewrite before it goes live.{`\n\n`}Comment “score” and I’ll share the checklist.</p></div></div></div>
        </div>
      </section>
      <section className="container-page py-20"><SectionHeading eyebrow="Why teams switch" title="Built for the moment before publishing — where performance is won." center>Schedulers tell you what happened after the post. PostPulse tells you what to fix before the audience ever sees it.</SectionHeading><div className="mt-12 grid gap-5 md:grid-cols-3">{features.map(([title, body]) => <div key={title} className="card"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-volt text-xl font-black">✓</div><h3 className="text-xl font-black tracking-tight">{title}</h3><p className="mt-3 leading-7 text-ink/65">{body}</p></div>)}</div></section>
      <section className="bg-white py-20"><div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><SectionHeading eyebrow="Every network" title="One draft in. Seven platform-perfect posts out.">Choose a primary network for scoring, then repurpose your rewrite across every channel without flattening your voice.</SectionHeading><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{PLATFORMS.map((p) => <Link key={p.id} href="/studio" className="rounded-2xl border border-ink/10 bg-paper p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"><span className="text-3xl">{p.emoji}</span><h3 className="mt-3 font-black">{p.label}</h3><p className="mt-1 text-sm text-ink/55">Up to {p.charLimit.toLocaleString()} chars</p></Link>)}</div></div></section>
      <section className="container-page py-20"><div className="dark-card grid gap-10 p-8 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:p-12"><div><span className="eyebrow border-white/15 bg-white/10 text-white/75">Flat pricing</span><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Start free. Upgrade when every post needs to win.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Free includes 25 analyses every month. Pro unlocks unlimited scores, all-network rewrites, saved history, and priority AI for ${pro.monthly}/month.</p></div><div className="rounded-3xl bg-white p-6 text-ink"><p className="text-sm font-black uppercase tracking-[0.18em] text-ink/45">Most popular</p><h3 className="mt-2 text-3xl font-black">{pro.name}</h3><p className="mt-2 text-5xl font-black">${pro.monthly}<span className="text-base text-ink/45">/mo</span></p><ul className="mt-5 space-y-2 text-sm font-semibold text-ink/70">{pro.features.slice(0, 5).map((f) => <li key={f}>✓ {f}</li>)}</ul><Link href="/pricing" className="btn-primary mt-6 w-full">Compare plans</Link></div></div></section>
      <section className="bg-paper-200 py-20"><div className="container-page"><SectionHeading eyebrow="Latest playbooks" title="Write posts that earn the next click." center /><div className="mt-10 grid gap-5 md:grid-cols-3">{posts.map((post) => <Link key={post.slug} href={`/blog/${post.slug}`} className="card transition hover:-translate-y-1 hover:shadow-lift"><p className="text-xs font-black uppercase tracking-[0.18em] text-ink/45">{post.category}</p><h3 className="mt-3 text-xl font-black tracking-tight">{post.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/62">{post.description}</p></Link>)}</div></div></section>
    </>
  );
}
