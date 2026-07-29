"use client";
import { useState } from "react";

const initial = [
 {name:"Instagram",handle:"@postivo.app",icon:"◎",connected:true},
 {name:"Facebook",handle:"Postivo Business",icon:"f",connected:true},
 {name:"TikTok",handle:"@postivo",icon:"♪",connected:true},
 {name:"LinkedIn",handle:"Postivo",icon:"in",connected:true},
 {name:"YouTube",handle:"Not connected",icon:"▶",connected:false},
 {name:"Threads",handle:"Not connected",icon:"@",connected:false},
];
export default function AccountConnections(){const [items,setItems]=useState(initial); function toggle(name:string){setItems(current=>current.map(x=>x.name===name?{...x,connected:!x.connected,handle:!x.connected?`@postivo.${name.toLowerCase()}`:"Not connected"}:x))} return <div className="accounts-grid">{items.map(a=><section className="card account-card" key={a.name}><div className="account-logo">{a.icon}</div><div className="account-copy"><b>{a.name}</b><small>{a.handle}</small></div><button onClick={()=>toggle(a.name)} className={`button small ${a.connected?"secondary":"primary"}`}>{a.connected?"Disconnect":"Connect"}</button></section>)}</div>}
