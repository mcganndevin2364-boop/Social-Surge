import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="app-layout"><Sidebar/><main className="app-main"><Topbar/>{children}</main></div>;
}
