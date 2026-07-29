import Link from "next/link";
import CalendarBoard from "@/components/calendar-board";
export default function CalendarPage(){return <div className="page"><div className="page-head"><div><h1>Content calendar</h1><p>Plan and review every post across all connected channels.</p></div><Link href="/dashboard/composer" className="button primary">＋ Create post</Link></div><CalendarBoard/></div>}
