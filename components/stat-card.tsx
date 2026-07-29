export default function StatCard({ label, value, trend, down = false, icon }: { label:string; value:string; trend:string; down?:boolean; icon:string }) {
  return <div className="card stat-card"><div className="stat-top"><span>{label}</span><span>{icon}</span></div><div className="stat-value">{value}</div><div className={`trend ${down ? "down" : ""}`}>{trend}</div></div>;
}
