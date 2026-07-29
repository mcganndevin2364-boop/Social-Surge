"use client";

import { useState } from "react";

const events: Record<number, {title:string; type:string}[]> = {
  1:[{title:"Launch teaser",type:""}], 3:[{title:"Founder story",type:"pink"}], 6:[{title:"Weekly tips",type:"green"}],
  8:[{title:"Product demo",type:""}], 10:[{title:"Customer quote",type:"pink"}], 13:[{title:"How-to reel",type:"green"}],
  15:[{title:"Feature spotlight",type:""}], 17:[{title:"Behind scenes",type:"pink"}], 20:[{title:"Growth tips",type:"green"}],
  22:[{title:"Case study",type:""}], 24:[{title:"Weekend post",type:"pink"}], 27:[{title:"Monthly recap",type:"green"}],
  29:[{title:"August preview",type:""}], 30:[{title:"Creator story",type:"pink"}]
};
const days = Array.from({length:35},(_,i)=>i-2);

export default function CalendarBoard(){
 const [selected,setSelected]=useState<number|null>(null);
 return <><div className="calendar-toolbar"><div><button className="button secondary small">←</button> <button className="button secondary small">Today</button> <button className="button secondary small">→</button></div><b>July 2026</b><select className="field" style={{width:"auto"}} defaultValue="month"><option value="month">Month</option><option value="week">Week</option></select></div>
 <div className="card calendar-card"><div className="calendar-grid">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x=><div className="day-name" key={x}>{x}</div>)}{days.map((d,i)=>{const valid=d>=1&&d<=31; return <div key={i} className={`calendar-day ${!valid?"muted":""} ${d===29?"today":""}`}><div className="day-number">{valid?d:(d<1?30+d:d-31)}</div>{valid && events[d]?.map((e,j)=><button key={j} onClick={()=>setSelected(d)} className={`calendar-event ${e.type}`}>{e.title}</button>)}</div>})}</div></div>
 {selected && <div className="toast">Selected post on July {selected}. Open the composer to edit it.</div>}</>;
}
