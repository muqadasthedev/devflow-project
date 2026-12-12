import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon,
  delta,
  tone = "blue",
  invertDelta = false,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  delta?: string;
  tone?: "blue" | "green" | "amber" | "red" | "slate";
  invertDelta?: boolean;
}) {
  const numericDelta = delta ? parseFloat(delta.replace(/[^0-9.-]/g, "")) : null;
  let deltaClass = "text-slate-500";
  if (numericDelta !== null && !isNaN(numericDelta)) {
    const good = invertDelta ? numericDelta < 0 : numericDelta > 0;
    deltaClass = numericDelta === 0 ? "text-slate-500" : good ? "text-emerald-600" : "text-red-600";
  }
  const iconBg: Record<string, string> = {
    blue: "bg-stat-gradient-blue text-indigo-600",
    green: "bg-stat-gradient-green text-emerald-600",
    amber: "bg-stat-gradient-amber text-amber-600",
    red: "bg-stat-gradient-red text-rose-600",
    slate: "bg-stat-gradient-slate text-slate-600",
  };
  const accentBar: Record<string, string> = {
    blue: "from-indigo-500 to-sky-400",
    green: "from-emerald-500 to-teal-400",
    amber: "from-amber-500 to-orange-400",
    red: "from-rose-500 to-red-400",
    slate: "from-slate-400 to-slate-300",
  };

  return (
    <div className="card-hover relative overflow-hidden rounded-xl border border-slate-200/70 bg-white/80 p-5 shadow-sm shadow-slate-200/50 backdrop-blur-sm">
      <span className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", accentBar[tone])} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
          {delta && (
            <p className={cn("mt-1 text-[11px] font-medium", deltaClass)}>{delta} vs last week</p>
          )}
        </div>
        <span className={cn("rounded-lg p-2", iconBg[tone])}>{icon}</span>
      </div>
    </div>
  );
}
