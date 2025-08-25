import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function KpiCard({
  title, value, delta, suffix
}: { title: string; value: number; delta: number; suffix?: string }) {
  const positive = delta >= 0;
  return (
    <div className="card p-5">
      <div className="text-slate-500 text-sm">{title}</div>
      <div className="mt-2 flex items-end gap-2">
        <div className="text-3xl font-semibold">{value.toLocaleString()}{suffix || ""}</div>
        <div className={`text-sm flex items-center ${positive ? "text-green-600" : "text-rose-600"}`}>
          {positive ? <ArrowUpRight size={16}/> : <ArrowDownRight size={16}/>}
          <span className="ml-1">{Math.abs(delta)}%</span>
        </div>
      </div>
    </div>
  );
}
