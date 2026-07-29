"use client";

import { useMemo, useState } from "react";

const platformList = ["Instagram", "TikTok", "Facebook", "LinkedIn", "YouTube"];
const aiVersions = [
  "Stop wasting hours posting the same content five different ways. ✨ Postivo helps you create once, tailor every caption with AI, and publish everywhere from one calendar. #SocialMedia #CreatorTools #SmallBusiness",
  "Your best content deserves more than one platform. Create it once, let AI adapt it for each audience, then schedule the whole campaign in minutes—not hours. 🚀",
  "One idea. Five channels. Zero copy-and-paste. Meet the simpler way to plan, customize, and publish social content everywhere. #ContentMarketing #SocialGrowth",
];

export default function PostComposer() {
  const [platforms, setPlatforms] = useState(["Instagram", "TikTok", "LinkedIn"]);
  const [caption, setCaption] = useState("Create once. Publish everywhere. Postivo turns one idea into a complete cross-platform campaign in minutes.");
  const [aiIndex, setAiIndex] = useState(0);
  const [toast, setToast] = useState("");
  const chars = useMemo(() => caption.length, [caption]);

  function togglePlatform(name:string) { setPlatforms(current => current.includes(name) ? current.filter(x=>x!==name) : [...current,name]); }
  function notify(message:string) { setToast(message); window.setTimeout(()=>setToast(""), 2600); }
  function rewrite() { const next=(aiIndex+1)%aiVersions.length; setAiIndex(next); setCaption(aiVersions[next]); notify("AI generated a new caption."); }

  return <>
    <div className="composer-layout">
      <section className="card composer-card">
        <label className="label">Publish to</label><div className="platform-selector">{platformList.map(name=><button key={name} onClick={()=>togglePlatform(name)} className={`platform-button ${platforms.includes(name)?"selected":""}`}>{platforms.includes(name)?"✓ ":""}{name}</button>)}</div>
        <label className="label" htmlFor="caption">Caption</label><textarea id="caption" className="textarea" value={caption} onChange={e=>setCaption(e.target.value)} placeholder="What do you want to share?"/><div className="composer-meta"><button onClick={rewrite} className="ai-button">✦ Rewrite with AI</button><span>{chars} characters</span></div>
        <div className="upload-box"><div><div style={{fontSize:26}}>⇧</div><b>Add photos or video</b><span>Drag media here or browse files</span></div></div>
        <div className="form-grid"><div><label className="label">Publish date</label><input className="field" type="date" defaultValue="2026-07-30"/></div><div><label className="label">Time</label><input className="field" type="time" defaultValue="18:30"/></div></div>
        <div className="composer-actions"><button onClick={()=>notify("Draft saved locally for this demo.")} className="button secondary">Save draft</button><button onClick={()=>notify(`Post scheduled to ${platforms.length} channels.`)} className="button primary">Schedule post</button></div>
      </section>
      <aside className="card preview-card"><div className="card-head"><h2>Live preview</h2><span className="status scheduled">Instagram</span></div><div className="preview-phone"><div className="preview-phone-head"><span className="avatar" style={{width:28,height:28,fontSize:10}}>P</span><span>postivo.app</span></div><div className="preview-phone-image">✦</div><div className="preview-caption"><b>postivo.app</b> {caption || "Your caption will appear here."}</div></div></aside>
    </div>{toast && <div className="toast">{toast}</div>}
  </>;
}
